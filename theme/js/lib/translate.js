"use strict";
// Machine translation for single-language lyrics; only the lyric lines are sent to the selected provider.
// Results are kept in <profile>\\audio-archive-cache\\lyrics\\ (tr-*.json); provider keys stay in local settings.

const TR_TARGETS = [["en", "English"], ["ja", "日本語"], ["ko", "한국어"], ["de", "Deutsch"], ["fr", "Français"]];
const TR_PROVIDERS = [["mymemory", "MyMemory (free, no key)"], ["baidu", "Baidu Translate (your APP ID + key)"], ["deepl", "DeepL (your API key)"]];
const TR_DIR = fb.ProfilePath + "audio-archive-cache\\lyrics\\";
const TR = { state: "", gen: 0 };   // state of the current track's translation: "" | TRANSLATING | QUOTA | KEY | OFFLINE | FAILED
const TR_STATE_TEXT = { TRANSLATING: "TRANSLATING…", QUOTA: "TRANSLATION QUOTA USED UP", KEY: "TRANSLATION KEY MISSING OR WRONG",
                        OFFLINE: "TRANSLATION OFFLINE", FAILED: "TRANSLATION FAILED" };

// SYSTEM_LANG (Windows' display language) comes from lib/i18n.js
// The translation choice in MENU › Translate lyrics controls whether machine translation is used.
function trSettings() {
    const target = getSetting("lyricsTarget", defaultLyricsTarget()), provider = getSetting("trProvider", "mymemory");
    const source = pickLyricsTrans(STATE.lyricsTrans || defaultLyricsTrans());
    return { source,
             target: TR_TARGETS.some(t => t[0] === target) ? target : defaultLyricsTarget(),
             machine: source === "machine" || source === "auto",
             provider: TR_PROVIDERS.some(p => p[0] === provider) ? provider : "mymemory" };
}

// ---------------------------------------------------------------------------------------------- language of the lines
const TR_WORDS = {
    en: "the and you i to my me is in of it that your we be for on all love me",
    de: "ich und die der nicht du das ist mein ein mich mir zu wir sie es auf",
    fr: "je et le la les tu pas de mon est un une que des moi toi on dans",
    es: "y el la que de no mi tu yo en me te los las es un una por",
};
// "ja" | "ko" | "zh" | "ru" | "en" | "de" | "fr" | "es"
function detectLang(texts) {
    let kana = 0, han = 0, hangul = 0, latin = 0, cyr = 0;
    for (const ch of texts.join(" ")) {
        const c = ch.codePointAt(0);
        if (c >= 0x3040 && c <= 0x30ff) kana++;
        else if (c >= 0x4e00 && c <= 0x9fff) han++;
        else if (c >= 0xac00 && c <= 0xd7af) hangul++;
        else if (c >= 0x400 && c <= 0x4ff) cyr++;
        else if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122) || (c >= 0xc0 && c <= 0x17f)) latin++;
    }
    const all = kana + han + hangul + cyr + latin || 1;
    if (kana / all > .04) return "ja";
    if (hangul / all > .2) return "ko";
    if (han / all > .3) return "zh";
    if (cyr / all > .3) return "ru";
    const words = texts.join(" ").toLowerCase().split(/[^a-zà-ÿœ']+/), score = {};
    for (const [l, list] of Object.entries(TR_WORDS)) { const set = new Set(list.split(" ")); score[l] = words.filter(w => set.has(w)).length; }
    return Object.keys(score).reduce((a, b) => score[b] > score[a] ? b : a, "en");
}
const sameLang = (src, target) => target.split("-")[0] === src;

// ---------------------------------------------------------------------------------------------------------- http
// asynchronous request through Windows' XMLHTTP, polled on a timer so the panel never waits; onDone(status, text)
function trHttp(method, url, body, headers, onDone, timeout = 20000) {
    let x;
    try { x = new ActiveXObject("MSXML2.XMLHTTP.6.0"); } catch (e) { onDone(0, ""); return; }
    try {
        x.open(method, url, true);
        for (const [k, v] of Object.entries(headers || {})) x.setRequestHeader(k, v);
        x.send(body || "");
    } catch (e) { onDone(0, ""); return; }
    const t0 = Date.now();
    const poll = () => {
        let rs = 0;
        try { rs = x.readyState; } catch (e) { rs = 4; }
        if (rs === 4) { let st = 0, txt = ""; try { st = x.status; txt = x.responseText; } catch (e) { /* none */ } onDone(st, txt); return; }
        if (Date.now() - t0 > timeout) { try { x.abort(); } catch (e) { /* gone */ } onDone(0, ""); return; }
        window.SetTimeout(poll, 80);
    };
    window.SetTimeout(poll, 80);
}
const formBody = o => Object.entries(o).map(([k, v]) => (Array.isArray(v) ? v : [v]).map(x => `${k}=${encodeURIComponent(x)}`).join("&")).join("&");
const utf8Len = s => unescape(encodeURIComponent(s)).length;

// MD5 of the UTF-8 bytes of a string, as hex (Baidu's request signature)
function md5(str) {
    const s = unescape(encodeURIComponent(str)), n = s.length, words = [];
    for (let i = 0; i < n; i++) words[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
    words[n >> 2] |= 0x80 << ((n % 4) * 8);
    const total = (((n + 8) >> 6) + 1) * 16;
    for (let i = 0; i < total; i++) words[i] = words[i] | 0;
    words[total - 2] = n * 8;
    const K = [], S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
                       4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
    let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
    for (let o = 0; o < total; o += 16) {
        let A = a0, B = b0, C = c0, D = d0;
        for (let i = 0; i < 64; i++) {
            let F, g;
            if (i < 16) { F = (B & C) | (~B & D); g = i; }
            else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
            else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
            else { F = C ^ (B | ~D); g = (7 * i) % 16; }
            const t = D; D = C; C = B;
            const x = (A + F + K[i] + words[o + g]) | 0;
            B = (B + ((x << S[i]) | (x >>> (32 - S[i])))) | 0;
            A = t;
        }
        a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
    }
    return [a0, b0, c0, d0].map(v => { let h = ""; for (let i = 0; i < 4; i++) h += ((v >>> (i * 8)) & 255).toString(16).padStart(2, "0"); return h; }).join("");
}

// ------------------------------------------------------------------------------------------------------ providers
// each: translate(texts, src, target, done) where done(list | null, error) and list has one translation per text
const TR_API = {
    mymemory: {
        maxBytes: 450,
        lang: l => l,
        run(texts, src, target, done) {
            const q = texts.join("\n");
            trHttp("GET", `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${this.lang(src)}|${this.lang(target)}`, "", null, (st, txt) => {
                if (!st) { done(null, "OFFLINE"); return; }
                let d = null; try { d = JSON.parse(txt); } catch (e) { /* not JSON */ }
                const out = d && d.responseData && d.responseData.translatedText;
                if (st === 429 || (d && d.quotaFinished) || /MYMEMORY WARNING/i.test(out || "")) { done(null, "QUOTA"); return; }
                if (!out || d.responseStatus !== 200 && d.responseStatus !== "200") { done(null, "FAILED"); return; }
                done(out.split(/\r?\n/), "");
            });
        },
    },
    baidu: {
        maxBytes: 5000,
        lang: l => ({ ja: "jp", ko: "kor", fr: "fra", es: "spa", en: "en", de: "de", ru: "ru" }[l] || "auto"),
        run(texts, src, target, done) {
            const id = String(getSetting("trBaiduId", "")), key = String(getSetting("trBaiduKey", ""));
            if (!id || !key) { done(null, "KEY"); return; }
            const q = texts.join("\n"), salt = String(Date.now());
            const body = formBody({ q, from: this.lang(src), to: this.lang(target), appid: id, salt, sign: md5(id + q + salt + key) });
            trHttp("POST", "https://fanyi-api.baidu.com/api/trans/vip/translate", body, { "Content-Type": "application/x-www-form-urlencoded" }, (st, txt) => {
                if (!st) { done(null, "OFFLINE"); return; }
                let d = null; try { d = JSON.parse(txt); } catch (e) { /* not JSON */ }
                if (!d) { done(null, "FAILED"); return; }
                if (d.error_code) { const c = String(d.error_code); done(null, c === "52003" || c === "54001" ? "KEY" : c === "54004" || c === "54003" ? "QUOTA" : "FAILED"); return; }
                done((d.trans_result || []).map(r => r.dst), "");
            });
        },
    },
    deepl: {
        maxBytes: 20000,
        lang: l => ({ en: "EN-US" }[l] || l.toUpperCase()),
        run(texts, src, target, done) {
            const key = String(getSetting("trDeeplKey", ""));
            if (!key) { done(null, "KEY"); return; }
            const host = /:fx$/.test(key) ? "api-free.deepl.com" : "api.deepl.com";
            const body = formBody({ text: texts, target_lang: this.lang(target) });
            trHttp("POST", `https://${host}/v2/translate`, body, { "Content-Type": "application/x-www-form-urlencoded", Authorization: `DeepL-Auth-Key ${key}` }, (st, txt) => {
                if (!st) { done(null, "OFFLINE"); return; }
                if (st === 403) { done(null, "KEY"); return; }
                if (st === 456 || st === 429) { done(null, "QUOTA"); return; }
                let d = null; try { d = JSON.parse(txt); } catch (e) { /* not JSON */ }
                if (!d || !Array.isArray(d.translations)) { done(null, "FAILED"); return; }
                done(d.translations.map(t => t.text), "");
            });
        },
    },
};

// translates the texts in chunks one after another; done(list | null, error)
function trBatch(api, texts, src, target, done) {
    const chunks = [];
    let cur = [], bytes = 0;
    for (const t of texts) {
        const b = utf8Len(t) + 1;
        if (cur.length && bytes + b > api.maxBytes) { chunks.push(cur); cur = []; bytes = 0; }
        cur.push(t); bytes += b;
    }
    if (cur.length) chunks.push(cur);
    const out = [];
    const next = i => {
        if (i >= chunks.length) { done(out, ""); return; }
        const chunk = chunks[i];
        api.run(chunk, src, target, (list, err) => {
            if (!list) { done(null, err); return; }
            if (list.length === chunk.length) { out.push(...list); next(i + 1); return; }
            // the provider merged or split lines: translate this chunk one line at a time
            const one = [];
            const single = j => {
                if (j >= chunk.length) { out.push(...one); next(i + 1); return; }
                api.run([chunk[j]], src, target, (l, e) => { if (!l) { done(null, e); return; } one.push(l.join(" ")); single(j + 1); });
            };
            single(0);
        });
    };
    next(0);
}

// ---------------------------------------------------------------------------------------------------------- entry
// Adds translations (line.b) to single-language lyrics L of `handle`: the community translation when the reader wants
// Chinese, else (or when there is none) machine translation if it is on. onUpdate() runs when they arrive or the state
// changes. Lyrics with two languages already, or in the reader's language, are left as they are. The translation source
// is its own setting, so what the file (or LRCLIB) has as its words can carry the NetEase translation.
function translateLyrics(handle, L, onUpdate) {
    const gen = ++TR.gen;
    TR.state = "";
    const S = trSettings();
    if (S.source === "off" || !L || L.langs > 1 || !handle) return;
    const texts = [...new Set(L.lines.map(l => l.a).filter(a => a && /\S/.test(a)))];
    if (!texts.length) return;
    const src = detectLang(texts);
    if (sameLang(src, S.target)) return;
    if (S.source === "off" || !S.machine) return;
    machineTranslate(L, texts, src, S, gen, onUpdate);
}

function machineTranslate(L, texts, src, S, gen, onUpdate) {
    const apply = map => {
        let n = 0;
        for (const l of L.lines) if (l.a && map[l.a] && map[l.a] !== l.a) { l.b = map[l.a]; n++; }
        if (n) { L.langs = 2; L.translated = S.provider; }
    };
    const file = TR_DIR + `tr-${fnv(texts.join("\n"))}-${S.target}-${S.provider}.json`;
    if (utils.IsFile(file)) {
        try { apply(JSON.parse(utils.ReadTextFile(file, 65001))); TR.state = ""; onUpdate(); return; } catch (e) { /* translate again */ }
    }
    TR.state = "TRANSLATING";
    onUpdate();
    trBatch(TR_API[S.provider], texts, src, S.target, (list, err) => {
        if (gen !== TR.gen) return;   // another track started
        if (!list) { TR.state = err || "FAILED"; onUpdate(); return; }
        const map = {};
        texts.forEach((t, i) => { if (list[i] && list[i].trim()) map[t] = list[i].trim(); });
        if (!utils.IsDirectory(TR_DIR)) utils.CreateFolder(TR_DIR);
        utils.WriteTextFile(file, JSON.stringify(map), false);
        TR.state = "";
        apply(map);
        onUpdate();
    });
}
