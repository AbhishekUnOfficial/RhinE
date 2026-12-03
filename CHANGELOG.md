# Changelog

Newest version first. Download any version from [Releases](https://github.com/ericzhang12111-cell/RhinE/releases).

## 2.4.3 — 2026-12-01

**Fixed**
- The installer, uninstaller and in-theme updater now close foobar2000 with `/exit` before falling back to closing the
  window (#56), so updating works even when foobar2000 is set to minimise to the notification area on close or is already
  hidden in the tray.
- When an automatic update fails (`-Yes`), the updater console now pauses before closing so error messages stay visible
  instead of disappearing immediately (#56).

## 2.4.2 — 2026-11-30

**Fixed**
- Fixed an `Index is out of bounds` error in the Archive view when the library changed while re-indexing (#55): the new
  handle list is now swapped in only when the worker's updated catalog arrives, and handle lookups check bounds.

## 2.4.1 — 2026-11-25

**Fixed**
- Character pack downloads and preview images now work after installing or updating the theme: the installer had left
  out `tools/pack.ps1`, so clicking a pack card did nothing and previews stayed blank.
- Character pack preview images now appear as soon as they finish downloading, failed downloads report an error on the
  card instead of failing silently, and hovering an uninstalled pack card shows its preview and material source on the
  right.

## 2.4.0 — 2026-11-25

**Added**
- Character packs: `06 STYLE` › `PRESETS` now starts with `CHARACTER PACKS`, fan-made looks built around one
  character, downloaded on request and kept apart from the theme (a pack can be withdrawn without touching the
  theme). A card reads `DOWNLOAD · size`; one click downloads that pack from the releases, checks its SHA-256,
  installs it beside the theme (updates keep it) and applies it. Each pack names the source of its material, with
  links.
- The first pack, SWEETPIE, for Xiaoke of Arknights: Endfield: its own colour scheme, a black-and-honey-yellow case
  with a waffle badge (in ARRAY, GRID and the ROOM), a honey enamel title tag, waffle and three-headed-dog icons
  across the interface, a waffle emblem, the Signal ring as a turning waffle (in 2D and CLASSIC a dog chasing a
  waffle), a dog dancing to the beat in place of the Lyrics spectrum, a picture for each view and side column, the
  mini player in yellow, and an intro film of her arrival. Material from Hypergryph's Arknights: Endfield, used as a
  free fan work.

**Fixed**
- Sort by rating now follows the average shown in the album file (to one decimal): rounded to whole stars, albums
  rated 4.2 and 4.4 tied and fell back to the artist order, which read as no order at all. Group by rating now
  groups by the whole stars reached, named by their range (`RATING 4.0 – 4.9`, `RATING 5.0`), instead of rounding
  (which put 1.5 – 2.4 under 2).

## 2.3.0 — 2026-11-24

**Added**
- NetEase streams in Hi-Res (24-bit, up to 192 kHz) for the accounts that have it (SVIP), lossless otherwise.
- NetEase playlists in the Archive: `GROUP` › `ONLINE` puts your liked songs and the playlists you made on shelves of
  their own, one shelf per playlist, its songs as album cases with their covers (or one case per song under `TRACKS`,
  one per playlist under `FOLDERS`), in `ARRAY`, `ROOM` and `GRID`. A double-click plays them through the 05 ONLINE
  bridge, VIP-only songs left out for other accounts; the album file lists the songs, tagged `LOCKED` or `VIP · TRIAL`.
  Right-click › `Online playlists in the Archive` chooses the playlists shown (collected ones too), and `Refresh online
  playlists` reads them again. A copy is kept on this computer, so the shelves show at once and stay while offline
  (`OFFLINE COPY`); NetEase is asked at most every 30 minutes, one playlist at a time, and only for the playlists that
  changed. Needs the bridge and a NetEase login in 05 ONLINE.
- Edit your NetEase playlists in 05 ONLINE: right-click a song › `Add to playlist` (your liked songs, a playlist you
  made, or a new one), or `Remove from “…”` in one of yours; right-click a playlist to rename or delete one you made,
  or to collect someone else's.
- A slide bar beside 05 ONLINE's long lists (a playlist of thousands of songs, search results, all playlists).

**Fixed**
- The Archive's `GROUP` and `SORT` are menus now, rather than rows of every choice; `GROUP` › `ONLINE` stands apart
  in it, with the playlists shown and `Refresh online playlists` right there while it is chosen.
- Clicking the cover in the bottom bar (or the profile card) while a NetEase song plays now opens its case under
  `GROUP` › `ONLINE` when the song is on a playlist shown there.
- Without media library folders, the Archive no longer shows the songs of the playlists 05 ONLINE fills (*NetEase · …*,
  *QQ Music · …*) as nameless cases.
- NetEase lossless (FLAC) songs now carry their title, artists, album and cover: the track card, the visualization and
  the bottom bar show the cover, and the playlist shows the artist (before, only MP3 songs had them). Songs not played
  yet show their artist and title apart instead of "?".
- foobar2000 could crash shortly after a NetEase playlist was started with the playlist view open (its total length was
  read while the songs were still being added).
- A NetEase account that became VIP (or SVIP) after logging in is now seen as one: VIP songs play in full instead of
  being treated as locked (the account is read again when the bridge starts).
- Updating the theme now updates the 05 ONLINE bridge too (it stayed as first installed).
- Online lyrics no longer come from another song of the same artist and length: NetEase and the LRCLIB search now also
  check the title (its aliases and translated names too), so a track found by its file name, with no title tag, gets
  no lyrics rather than wrong ones. What was found before is looked up again once.
- With the theme in Chinese on a Windows in another language, AUTO now asks NetEase when LRCLIB has nothing and the
  NetEase translation is on, as on a Chinese Windows (settings you already chose are kept).

## 2.2.0 — 2026-11-19

**Added**
- Double-click a case in the Archive's `ARRAY` or `ROOM` to play its album (asked for on Reddit); a single click still
  selects or inspects. In all three layouts a double-click on the album already playing lets it go on (a paused one
  resumes) instead of starting it again.
- The playlist manager plays a playlist: `Enter`, or `Play playlist` at the top of a row's right-click menu. It starts
  from the top (from a random track under Random or Shuffle (tracks), from the first track of a random album or folder
  under Shuffle (albums / folders)); the playlist already playing goes on, a paused one resumes; an empty one only
  becomes active.
- The theme's own playlists (*Archive · Album*, *Archive · Favourites*, *Search*, *Library · Shuffle*) are muted in
  the manager and tagged `THEME`, and the playlist head shows *Archive · Album* under the album it holds
  (album — artist).
- `GROUP` › `ARTIST` in the Archive (asked for on Reddit): one group per album artist, read from the `ALBUM ARTIST` tag
  as MusicBrainz Picard writes it (else the artist of most of the album's tracks, guest "feat." credits left out), with
  different spellings of one name kept together and the artists in sort-name order (`ALBUMARTISTSORT` / `ARTISTSORT`).
  The old initial-letter grouping is now `A–Z`.
- Group and sort by rating (asked for on Reddit): `GROUP` › `RATING` puts albums under 5 to 1 and then the ones not
  rated (an album counts as the mean of its rated tracks), `SORT` › `RATING` puts the highest rated first. Both follow
  new ratings a second after you give them.
- Right-click › `One shelf per artist or folder` (on by default): grouped by artist or folder, each one has its own
  shelf instead of sharing it with its neighbours.
- The two graphs of the Signal view (3D and 2D) can be swapped (asked for on Reddit): `PANELS` at the top right, or a
  right-click in the view. Under the ring: the spectrum, a small lyrics window (the sung line with a karaoke rule and
  its translation or romanization), level meters (L / R with a held peak, `PEAK` / `RMS` / `CORR`) or a stereo scope
  (a goniometer between balance and correlation), or nothing. Along the bottom: the signal trace, the sung line of
  the lyrics alone, with a thin rule filling up until the next line (click it to play it again) or a 60 s level history with a thin seek rule, or nothing. CLASSIC is
  unchanged.
- A square mini player (asked for on Reddit), 304 × 304 beside the wide 560 × 136 one, with the same parts: a large
  cover, the lamps, meters, volume fader and time beside it, the lyric line or the track, the progress line and the
  keys. Both shapes come in black and in white (or follow light / dark).

- Problem reports without telemetry: `MENU › Audio Archive › Report a problem` opens a prefilled GitHub issue in the
  browser or copies the diagnostics (versions of the theme, foobar2000, Columns UI, JSplitter and Windows, the look and
  view in use, the library's size, the recent errors; no file names, folders or tracks). Script errors are kept in
  `audio-archive-cache\errors.log` (the last 40, the user's folders taken out), and a green `ERROR · REPORT` plate in
  the header shows a new one until its menu is opened. Nothing is sent by the theme.

**Changed**
- `06 STYLE` is laid out by what you change: `ARRAY CASE`, `COLOUR SCHEME` and `ROOM CASE` are pages of their own
  (they were `CASE & COLOUR` and two rows under `DISPLAY`). `ROOM CASE` shows each of the room's cases as a render of
  the room in that case, then the lights of the one in use, each as a render too.
- CLASSIC's lyric plate is a plain rectangle (no cut corners) without the warning stripes at its right end.
- `ONLINE` comes before `STYLE` in the header: `05 ONLINE`, `06 STYLE` (keys `5` and `6`).
- In the room, a click on the selected case lifts it at once and the inspection fades in a moment later, so a
  double-click plays the album without the inspection flashing up first.
- The mini player's shape and colour are easier to find: `MENU › Audio Archive › Mini player` now opens it and picks
  its `Shape` (wide / square) and `Colour` (black / white / follow light / dark) before it is open; its right-click
  menu has `Shape` beside `Colour`. A mini player dragged to a place of its own keeps its edges nearest its corner
  there when the shape changes.
- Double-clicking a playlist in the manager now plays it instead of renaming it (asked for on Reddit; a single
  click still only selects). Rename with `F2`, the right-click `Rename…`, or a double-click on the name in the
  playlist head.
- `PLAY ALBUM`, `OPEN ALBUM` and the artist page's play button and tracks back up *Archive · Album* before refilling
  it, so Edit › Undo brings back what was in it; if that playlist is locked, a fresh one is made instead of failing silently.
- Grouped by folder, a shelf is named by its folder alone (the list of shelves still shows the whole path). `A–Z` and
  `SORT` › `ARTIST` go by the artist's sort name: "The Beatles" under B, "Ólafur Arnalds" under O instead of `OTHER`.
  The right-click menu lists every grouping and sort the top bar has.

**Fixed**
- A `RATING` tag written as 0–255 (as Windows Media Player and MediaMonkey do) reads as 1–5 (64 as 2, 128 as 3, 196 as 4);
  before, everything above 100 read as 5 and 64 as 3.
- Clicking the selected case in the array now inspects it reliably: the case under the still mouse is found again as
  the shelf slides and after an inspection closes, and the selected case is outlined under the mouse too.
- The album file's `PLAY ALBUM` and `OPEN ALBUM` work while a case is inspected; before, a click only closed the
  inspection.

## 2.1.1 — 2026-11-15

A small special release for the League of Legends World Championship.

**Added**
- `05 STYLE` › `PRESETS` › `WORLDS 2026 · SPECIAL`: four League of Legends World Championship special presets
  (`CHAMPIONS · BRONZE`, `STONE`, `NOIR`, `LIGHT`), each with its own wallpaper and the custom colours, custom case and
  title tag taken from it, in dark mode with the room in `WHITE`, backlit; applying one replaces your custom colours
  and custom case. The backgrounds were generated with Image-2.6-Sunburst and laid out in Photoshop.
- A wallpaper can leave the track card's column plain (the special presets do).

## 2.1.0 — 2026-11-14

**Added**
- The Archive's `ROOM` layout inspects too: click the selected case, press `Enter`, or click the cover in the bottom bar
  or the signal profile card, and the case is shown square-on over the room, rendered in the same room as the material,
  light and mode in use. Before, the cover and the card switched the Archive to `ARRAY`.
- While the Archive shows the room, the case on the track card is the room's case.
- `RHINE LAB`'s case: clear, as in the PV; its label runs down with rounded corners and carries the album (on the
  track card, the track), with a vent etched under it.

**Changed**
- The `LIGHT` / `DARK` switch is gone from the bottom bar; `T`, `05 STYLE` › `MODE` and `MENU › Audio Archive` switch the
  mode.

**Fixed**
- `WHITE` in the room looked yellow in light mode (all three lights).
- `06 ONLINE`: some NetEase songs would not play ("Unsupported format"): they are FLAC files the service labels as MP3.

## 2.0.0 — 2026-11-11

**Added**
- `06 ONLINE`: NetEase Cloud Music and QQ Music inside the theme. Log in by scanning a QR code with the service's app
  (no password; the login stays on this computer, encrypted, and goes when you log out), then browse the day's
  recommendations, your liked songs and playlists, search the service from the header's search box, and play: a
  playlist becomes a foobar2000 playlist, with titles, artists and covers. It plays what your account may play, at the
  quality your account gets; nothing is decrypted or unlocked. The first time, the view installs a small local bridge
  (Node.js and the services' community libraries, about 160 MB) beside the foobar2000 profile; it runs only while
  foobar2000 does.
- Playlist import (`06 ONLINE` › `IMPORT`, no account needed): paste a NetEase or QQ Music playlist link, or open a
  file (Exportify's CSV for Spotify, Spotify's own `Playlist1.json`, a CSV, or "artist - title" lines). The songs your
  library has become a foobar2000 playlist; the rest are written to a list of what is missing. With a Spotify app of
  your own (Premium required by Spotify) a Spotify link can be read directly.
- Archive `LAYOUT` › `ROOM`: the cases stand in rows in a rendered room, the selected one lifted out with its cover.
  Five materials in `05 STYLE` › `DISPLAY`: `FROST`, `GLASS`, `WHITE` and `BLACKOUT` (these two with a choice of
  lighting), and `RHINE LAB`, a frosted translucent case after the original (light mode).
- Mini player (`M`, or `MENU › Audio Archive › Mini player`): a small always-on-top rack unit with the cover, the
  current lyric line or the track, level meters, seek, volume and the transport keys. Drag it anywhere; it remembers
  its corner; right-click for a black or a white unit (or one that follows light / dark). A double-click or `⤢` goes back to the full window.
- `05 STYLE` in four tabs (`CASE & COLOUR`, `TITLE TAG`, `DISPLAY`, `PRESETS`). A preset is a whole look (case, scheme,
  mode, background, tag, font, wallpaper): eight come with the theme, and `SAVE THIS LOOK` keeps up to twelve of your
  own.
- Archive right-click: add the album, track or folder to a playlist (a new or an existing one), and `Properties (edit
  tags)…`. Tracks can also be dragged onto a playlist in `02 PLAYLISTS`.
- A jump list of the shelves: click (or wheel over) the shelf name under the Archive.
- The artist lookups can be switched off (Archive right-click › `Artist file: look artists up online`); cached files
  and your own `artist.txt` / `artist.jpg` still show (#52).
- The light / dark switch in the bottom bar can be full, one button, or hidden (`MENU › Audio Archive`).

**Changed**
- Mixed Chinese / Japanese / Korean and Latin text: letters and figures keep the interface font instead of falling
  back to the CJK font with the rest of the line, both sit on one baseline, and CJK is set slightly smaller and
  tighter.
- The text size now reaches the playlist's own list too (Columns UI's fonts are switched with it).
- The Simplified and Traditional Chinese interfaces are reworded in plain player language instead of literal
  translations.
- The Archive's top bar folds its controls into menus when the window is narrow; `Compact top bar` in the Archive's
  menu keeps it folded.
- The NO LYRICS / SEARCHING notice is neutral; the accent is kept for a missing file.

**Fixed**
- `05 STYLE`, the artist page and `06 ONLINE`'s side rail scroll when the window is too low for them (#51).
- Lyrics no longer run under the `SOURCE` switch.
- The playlist's name always shows in its header; the figures beside it give way first.
- A thin white line at the edge of some covers.
- `F11` did nothing on an installed copy (`window.ps1` was not copied by the installer).
- Uninstalling also removes the online bridge and its saved logins.

## 1.11.0 — 2026-11-02

**Added**
- Archive: folders as cases. `SHOW [ALBUMS | TRACKS | FOLDERS]` › `FOLDERS` makes every folder one case, whatever the
  album tags in it, so a playlist downloaded into one folder is one case instead of dozens of one-track albums. A case
  holds the tracks right in its folder (a `CD1` / `Disc 2` folder counts as its parent); a subfolder is a case of its
  own, so no track is in two, and the tracks left loose beside subfolders make a case of their own, `<folder> · LOOSE
  TRACKS`. `GROUP` › `FOLDER` puts every case on the shelf of the folder it lies in, named by its path from the media
  library folder (`Music › Anime`); with `TRACKS` each folder is a shelf. Folders can have the heart too.
- Borderless full screen: `WINDOW` › `BORDERLESS` under `DISPLAY` in `05 STYLE`, `MENU › Audio Archive › Borderless
  full screen`, or `F11`. The window loses its title bar and frame and covers the whole monitor it is on, the taskbar
  too; switched off, it goes back exactly where it was. It stays on at the next start until you switch it off.
- Light / dark can follow Windows: `MODE` › `SYSTEM` in `05 STYLE`, or `MENU › Audio Archive › Follow Windows light /
  dark`. Each switch of Windows' setting then changes the theme with its usual sweep; `T` or `LIGHT` / `DARK` set a
  fixed mode again (#46).
- Factory title tags: 13 tags rendered in real materials, each in its own colours (kraft and manila card, enamelled
  steel, anodised aluminium, leather, carbon fibre, bamboo, brass), in all four shapes. Pick `FACTORY` in `05 STYLE` ›
  `TITLE TAG` and choose one on the right; the ones suggested for your colour scheme and case are marked. The song's
  title is printed the way the rest of the tag is: etched, foil-stamped, pressed or printed. The other finishes are as
  before.

**Changed**
- The installer installs JSplitter 4.3.3 when it is missing (3.9.4 before). The guide no longer suggests switching to
  3.9.4 for a black window: *Error setting panel config* means the layout did not load, so check that foobar2000 and
  JSplitter are both x64 and run `install.cmd` again (#47, thanks to @dima-lur).

**Fixed**
- Cover grid: with `GROUP` › `FAV`, taking the heart from the last favourite could stop the Archive with a script error
  (`g is undefined`).
- The intro film no longer plays again when foobar2000 builds its panels anew while it runs (reported when Windows
  switches light / dark, #46).

## 1.10.2 — 2026-10-26

**Added**
- Archive: the frosted glass on the cases that are not selected (their covers blurred, as since 1.0) can be switched
  off, so every cover shows sharp: right-click the Archive › `Frosted glass on the cases`, or `GLASS` under `DISPLAY` ›
  `ARCHIVE` in `05 STYLE`.

**Fixed**
- The header no longer overlaps itself in a narrow window: the navigation drops its numbers first, then the clock and
  the wordmark's text give way, and at last the navigation shows only the numbers.

## 1.10.1 — 2026-10-26

**Fixed**
- Artist files: after the interface language was changed, the biography could stay in the old language. It now comes
  in the new one (the file says it is looking the artist up meanwhile), and an `artist.txt` you edit is read again after
  a restart.

## 1.10.0 — 2026-10-26

**Added**
- Artist files: the album file's third page, `ARTIST`, shows who made the album: their picture, profile, biography,
  genres and related artists (those in your library marked), with `PLAY ARTIST`. `OPEN FILE` (`I`) opens the artist's
  file over the shelves, in a room of cases lit from below, and its `MAP` places the related artists around them. From
  MusicBrainz, Wikipedia (in the interface language when there is an article), Deezer, NetEase, Wikimedia Commons and
  ListenBrainz, kept for 30 days; `artist.txt` / `artist.jpg` beside an album replace the text or the picture (#25, thanks to
  @RusticBewildered for the idea).
- Wallpapers that come with the theme: `TOPOGRAPHY`, `STREAMS`, `PRINT` and `SURVEY`, each in a dark and a light
  version that follows the mode, kept quiet in the middle where the text sits. Pick one under `COMES WITH THE THEME` in
  `05 STYLE` › `DISPLAY` › `WALLPAPER ›`; a picture of your own works as before.
- The artist's albums and tracks in your library, to play: `IN YOUR LIBRARY` on the `ARTIST` page shows their covers
  (a click plays the album), and the artist file has a `LIBRARY` tab with every album and track (a click on a track
  plays the artist from there); `IN LIB` opens it.
- Side columns you can widen or narrow: drag the edge of the Playlists view's list and card, the Lyrics view's left
  column and card, or the Archive's album file; a double-click on the edge puts it back.
- The text size as a number: `SIZE` in `05 STYLE` takes any size from 8 to 15 (10 is 100 %), typed or stepped with
  − / +, the wheel or ↑ ↓.
- Archive: a case on another shelf answers the mouse, and a click switches to its shelf with it selected (#42); an
  option shows the two shelves in front, see-through, so you can click back to them (right-click › `Show the shelves in
  front (see-through)`, off by default; #43). Thanks to @CocytusChen for both.

**Changed**
- The search field works like a text box: click to place the caret, drag or Shift+click to select, double-click a
  word, `Ctrl+A` / `C` / `X` / `V` / `Z`, a right-click menu, and a × that clears it.
- `05 STYLE` › `DISPLAY` in four tidy groups (TEXT, ARCHIVE, PAGE, TITLE TAG) whose rows line up; a setting that does
  not apply stays in place, dimmed. The title tag is turned off with its own `OFF` card.
- Archive: an open inspection follows the music. When the next album starts (with `TRACKS`, the next track) while the
  playing one is inspected, its case slides out and the new one slides in.

## 1.9.1 — 2026-10-20

**Changed**
- Archive: the shelves move without jumps. A shelf stops exactly in place instead of a few pixels short, the shelves
  behind shade smoothly as they move, the selected case clears and frosts gradually, and the titles, row numbers and
  spine labels fade instead of popping (#37, thanks to @CocytusChen).

**Fixed**
- Archive: changing the sort, the grouping or `ALBUMS` / `TRACKS` no longer makes the shelves blink for a frame (#36,
  thanks to @CocytusChen).
- A panel that reloads (after switching the interface language, for instance) could now and then miss the current
  settings and show an empty view.

## 1.9.0 — 2026-10-19

**Added**
- Favourites: a heart on tracks and albums, apart from the rating. Give it on the signal profile card, beside
  `OPEN ALBUM`, on the album file's `TRACKS` page, from the Archive's menu, or with `H` for the playing track. `GROUP` ›
  `FAV` puts the favourites first, and `Open favourites playlist` collects them in *Archive · Favourites*. A track's
  heart is kept in JSplitter's database (no files written) or, if you choose, a `LOVED` tag (#17).
- Instrumentals: right-click the Archive › `Play albums without instrumentals` leaves out tracks titled Instrumental,
  Off Vocal, Inst. or Karaoke when an album plays (a track you click still plays), and the playlist manager's
  `Remove instrumentals (N)` takes them out of a playlist, undoable (#18).
- Romanized lyrics for Japanese and Korean: a line in Latin letters under the sung line (`MENU › Translate lyrics`, or
  the Lyrics view's state chip). Korean is converted by the theme; Japanese romaji come from NetEase (#20).
- Edit lyrics: the track's own `.lrc` opens in Notepad (made from the shown lyrics when there is none), and what you
  save shows at once: right-click the Lyrics view (#20).
- The interface in Korean, French and German (#31).

**Changed**
- Archive: shelves hold 10 to 30 cases, and a large group is shared out evenly instead of leaving a few cases alone
  on a shelf (#33, thanks to @CocytusChen).
- Archive: with every track shown, the tracks of one album stay together and in order when sorted (#32, thanks to
  @CocytusChen).
- The transport's playhead glides instead of stepping (#34, thanks to @CocytusChen).

**Fixed**
- A very narrow title tag (a narrow window, or while resizing) could stop the Style view with "Font failed".
- After switching the interface language, the lyrics could lose their translation until the next track.

## 1.8.0 — 2026-10-18

**Added**
- Title tag: the song's title printed on a rendered tag on the signal profile card and the album file. Four shapes,
  seven finishes (plastic, paper, brushed metal, translucent, transparent, Tide and Aurora glass), coloured by the
  scheme, the case or your own colours; the see-through finishes show the page through them (`05 STYLE` ›
  `TITLE TAG`; hover a card for a preview).
- Fonts: Oxanium and Chakra Petch beside Geist Mono (`05 STYLE` › `FONT`).
- Emblem: the header shows the Möbius ring or nested triangles (`05 STYLE` › `EMBLEM`).
- Lyrics: a source switch under the Lyrics view's title and in the menu: AUTO, LOCAL, LRCLIB or NETEASE. LRCLIB and
  NETEASE use only that service, even when the file has lyrics of its own (#26, thanks to @RiBunsyou).
- Lyrics: the translation has its own setting: off, NetEase community, machine translation or automatic, in
  `MENU › Translate lyrics` or from the Lyrics view's state chip (#26).

**Changed**
- Sharper on high-DPI screens: the inspection frames, the array cases, the rails and the Möbius ring are rendered at
  twice the pixels; on screens scaled above 125 % the covers are 512 px and the large cover 1280 px. The download is
  about 400 MB larger.
- A custom case made with an earlier version is made again from the new renders at start, in its colours.
- `Fetch lyrics online (LRCLIB)` is replaced by the lyrics source; your settings carry over.

**Fixed**
- Archive: the album file's `+ N MORE · ALL TRACKS` showed {0} instead of the number of tracks (#29).
- Lyrics: enhanced LRC files (a time stamp on every word) showed the word stamps as text.

## 1.7.2 — 2026-10-15

**Added**
- Ratings: rate tracks 1 to 5 by clicking the marks on the album file's new `TRACKS` page or on the signal profile
  card, or with `Ctrl+1` – `Ctrl+5` (`Ctrl+0` clears). They are kept in JSplitter's own database, so no file is
  written, or in foo_playcount's statistics when it is installed; right-click the Archive › `Ratings saved in` to pick
  file tags instead.
- Archive: the album file has a second page listing every track with its rating, so a library can be browsed and rated
  without opening a playlist; the two dots at its bottom, or `L`, turn the page.
- Archive: `Shift` + wheel (or a sideways wheel) switches shelves, as `←` `→` do; in the grid it jumps a section.
- A halftone of dots on the album file and the signal profile card: along the bottom, in the lower right corner or
  off, faint to strong (`05 STYLE` › `HALFTONE`, `DOTS`).

**Fixed**
- Startup: with a large library of CUE albums, 1.7.1 could make foobar2000 report the Archive's script as not
  responding (#24). The CUE sheets are now read a little at a time, and each folder once.
- Archive: CUE sheets saved in a Japanese or Chinese code page (as EAC writes them) are read, so their albums show as
  their tracks too.

## 1.7.1 — 2026-10-13

**Fixed**
- Lyrics and Signal: after a song at 44.1 or 48 kHz, a high-resolution one (88.2 to 192 kHz) froze the view's animation:
  the lyrics jumped once a second instead of scrolling, and the spectrum and read-outs stood still.
- Lyrics: a track with no artist tag gets its lyrics online too, found by its title and length.
- Archive: an album kept as one image file with a CUE sheet (WAV, FLAC or APE plus .cue) shows as its tracks, with the
  sheet's titles, artist and year, also when foobar2000's media library leaves the .cue files out.

## 1.7.0 — 2026-10-12

**Added**
- `BLACKOUT`, a black case skin: black anodised aluminium, black-on-black etching, topographic lines on the spine
  and one white light (#22).
- Your own case: the `CUSTOM` card under the case skins in `05 STYLE` takes a base colour and an accent from curated
  matte plastics and a pattern (stripes, blocks or an edge band), and makes the case from them (#9).
- Your own colour scheme: the `CUSTOM` card in `05 STYLE` lets you pick the page, text and accent colour for light and
  for dark; every other colour follows, and the contrast of text and accent is shown (#21).
- Wallpaper: a picture of your own behind the views you pick (Archive, Playlists, Lyrics, Signal), in `05 STYLE` ›
  `DISPLAY` › `WALLPAPER`. Shown clear, frosted or as a halftone dot screen, under a light, medium or strong veil of the
  page colour so the text stays readable.
- `MATCHA`, a colour scheme of creamy white and matcha green: cream pages in light mode, cream type on deep matcha in
  dark.
- `LIVEWIRE`, a colour scheme of lime signal and steel cyan: lime pages in light mode, lime type on near-black in dark.

## 1.6.1 — 2026-10-12

**Changed**
- Archive: choose what the case under the mouse shows, in right-click › `Case under the mouse`: an outline (as in 1.6.0),
  its title (the album's, or the song's when every track is shown) or nothing.

## 1.6.0 — 2026-10-12

**Added**
- Open a track's folder: `F` (or click `FILE` on the signal profile card) opens the folder of the playing track, with
  the file selected; in the Archive, `F` or right-click › `Open containing folder` opens the selected album's.
- Archive: hold the album index under the shelf and drag along it; the album under the mouse is named as you go and
  releasing selects it. Hovering the index names the album too (#8).

**Changed**
- The update check also runs while foobar2000 stays open (once a day, as at start), so the `UPDATE` chip appears without
  a restart (#14).
- Archive: `←` goes to the next shelf, which stands behind on the left, and `→` back to the one in front; the arrows
  around the shelf name match (#16).
- Archive: the case under the mouse is outlined, and a click lands on the case you aim at. A click counts the whole
  case (its face and top edge) where it stands, so the lift under the mouse no longer moves the target (#7).
- The intro film says `CLICK TO SKIP` (a click ends it; `MENU › Audio Archive` turns it off).
- `RANDOM PICK` stays smooth: the album panel waits until the pick lands.

**Fixed**
- Lyrics: a line too long for the column wraps onto a second (the current line onto up to three) instead of ending in
  `…` (#15).

## 1.5.1 — 2026-10-11

**Fixed**
- `RANDOM PICK` across many shelves no longer draws two shelves on top of each other, and a shelf leaving towards
  you no longer vanishes on its way out: the shelves move as one row of rows (thanks to @sm-steel for the report).

## 1.5.0 — 2026-10-10

**Added**
- `HEARTH`, a warm colour scheme of walnut and candlelight in light and dark, made for `REAL STYLE` (and fine with any
  floor). With `REAL STYLE` chosen, the `05 STYLE` view offers it next to the floor.
- Ultrawide screens: when the Archive is more than twice as wide as it is tall, more shelves stand side by side to
  fill it (up to 24), each case at its usual size (thanks to @Xuduxiu, #2).

**Changed**
- `PLAY ALBUM` in the Archive shows its key, `SPACE` (it plays the selected album, or pauses it while it plays).
- The titles on the cases' top edges and the floors' shadows cost less to draw, so a screen full of shelves stays
  smooth.

**Fixed**
- Playlists (`ALBUM` layout): clicking `NO.` puts a sorted playlist back in album order (disc and track). Until now,
  after sorting by title there was no way back.

## 1.4.0 — 2026-10-09

**Added**
- A floor under the Archive array: `FLOOR › LAB DECK` in the `05 STYLE` view (or `MENU › Audio Archive › Archive
  floor`) stands the shelves on a rendered lab deck, with their shadows on it, in light and dark. `PLAIN` keeps the
  page colour.
- `FLOOR › REAL STYLE`: the Archive as one rendered scene, frosted cases in their rails on a walnut desk in warm
  light, each case shaded by its neighbours. It always uses the FROST case.
- `RANDOM PICK` in the Archive (or `R`): the selection runs through the shelves and slows down on a random album,
  which is lifted out and plays (in the grid it is selected and plays).
- Each case's title is printed on a strip along its top edge, so the shelves can be read from above like records in a
  crate (right-click the Archive to turn it off).

**Changed**
- The case skins are lit from the right: in the Archive the cases' tops and spine sides catch the light and the gaps
  between them are no longer in shade, so every case stands out and the covers behind the front one stay visible
  (array and inspection; the profile card is unchanged).

**Fixed**
- The intro film plays every time foobar2000 starts (it is on by default; `MENU › Audio Archive` turns it off). Until now
  it was usually seen only on the first start after installing: on later starts it began before the window had a size
  and played unseen.
- Lyrics written into the file are read in every common form: plain lyrics (without time stamps) are shown, unsynced,
  and scroll with the wheel; MP3 lyrics (shown by foobar2000 as `UNSYNCED LYRICS`) are found, timed or not. Synced
  lyrics online still take precedence over plain ones.
- On smaller windows (such as 1366 × 768) the selected case near the end of a shelf could sit under the Archive's top
  bar, cut off; a shelf now scrolls far enough, and again when the window is resized.
- The update check's jsDelivr fallback (for when GitHub cannot be reached) asks for the latest release rather than
  the main branch, which jsDelivr can serve hours out of date.

## 1.3.0 — 2026-10-08

**Added**
- Portable bundle `RhinE-1.3.0-portable.zip`: unzip, double-click `Setup.cmd`, done.
- One-click install into your own foobar2000: double-click `install.cmd`. It finds foobar2000, offers to close it, and
  installs Columns UI and JSplitter when they are missing. `uninstall.cmd` works the same way.
- `DSP` in the bottom bar: pick a DSP preset, open the equalizer or the DSP Manager.
- `PREFERENCES` in the header opens foobar2000's Preferences.
- `VISUALIZATIONS` in the Signal view opens foobar2000's visualizations and those of installed components.
- `+ ADD MUSIC FOLDER` in the empty Archive.
- One-click updates from now on: an `UPDATE` chip in the bottom bar when a new version is out; it downloads only what
  changed (GitHub, else jsDelivr), checks it and restarts foobar2000 with your settings.

**Changed**
- Installation guides are now separate and short: `INSTALL.md`. Everything else is in `README.md`.

**Fixed**
- Light / dark now also switches in translated (e.g. Chinese) builds of foobar2000; if it still cannot, a message says
  where to switch it.
- Translated lyrics: many more lines get their translation. NetEase often splits, joins or words lines differently from
  LRCLIB; lines are now matched by how alike they are, in order (Believer: 44 of 45 lines instead of 37).

## 1.2.0 — 2026-10-08

**Added**
- Interface language: English, Chinese and Japanese (`MENU › Audio Archive › Language`; follows Windows by default).
- Translated lyrics: Chinese community translations from NetEase Cloud Music (on by default for Chinese Windows), and
  optional machine translation (MyMemory, Baidu Translate, DeepL). NetEase also fills in lyrics LRCLIB does not have.
- Lyrics view: scroll with the mouse wheel to read ahead or back, click a line to play from it.

**Changed**
- Updating keeps your settings (skin, scheme, light / dark, sizes, Archive options, language).
- JSplitter 4.3.x works (3.9.4 still fine). The installer stops with a clear message on 32-bit foobar2000.
- Smaller download: about 210 MB instead of 320 MB.

**Fixed**
- The profile card no longer cuts its last line in half on short windows (1366 × 768).

## 1.1.0 — 2026-10-07

**Added**
- Inspect the playing album from the bottom bar's cover or the *Signal profile* card.
- Text size (90 – 150 %), Archive array scale (80 – 130 %), inspection size (100 – 150 %).
- Lyrics view: a live spectrum panel and balanced columns.

**Fixed**
- Layout at large text sizes and on 4K screens.
- A non-square cover no longer changes shape while inspecting it.
- A long format badge no longer covers the album number.

## 1.0.0 — 2026-10-06

First release: Archive, Playlists, Lyrics, Signal and Style views, ten case skins, five colour schemes in light and
dark, the intro film, synced lyrics with LRCLIB.
