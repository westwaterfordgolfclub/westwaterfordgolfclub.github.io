# Notes for Claude

Standing rules for this app. Read this first, and update it in the same change when a rule or the setup changes.
This repository is public: nothing private here, no passwords, no personal details.

## What this is

The West Waterford Golf Club app: one HTML file, no build step, on GitHub Pages from `main`.
Test address: https://westwaterfordgolfclub.github.io/. Final address, once the club's website person has set it up:
https://app.westwaterfordgolf.com/. Members are told about the app only when the final address works.
The custom domain is set in GitHub's Pages settings only when the club's website person is ready to add the DNS record
(CNAME `app` to `westwaterfordgolfclub.github.io`): once it's set, the test address forwards to it and nothing opens until
the record is there.
How it works, and what is changed by hand, is in `README.md`.

## Working with the owner

- The owner is not a developer: explain in plain language, no jargon.
- Visual or feature changes: send screenshots first, and go live only when the owner says so.
- Bug fixes may go live straight away. Say what changed.
- No pull requests unless asked. Never ask for, or handle, passwords.
- Keep this app apart from the Munster GAA apps: never on their address (their staff login is stored there).
- A request in the golf chat means this app only (the owner, 31 Dec 2026): a "code check" asked for there once took in the
  three Munster GAA apps as well, unasked. Leave those alone unless the owner names them.

## Rules

- The club is happy for its photos to be used, the Junior Sixes group photo and photos in new notes included
  (30 Dec 2026; the owner checked with the club officers and the club's website person).
- Junior members' names may be shown: they give consent for the website and the app when they join (the owner, 30 Dec 2026).
  The names on the certificates in the Junior Sixes photo were blurred before that was known: the owner can have them back.
- If a kept photo is replaced, give it a new file name and change `PHOTOS` in `sw.js`, so phones drop the old one.
- The club website refuses to show its photos on other sites. Don't work around that: the club allows the app's address.
- Prices come from the club website, never typed in. Its green fees page can hold two years of rates: the app
  shows one year only, so nobody sees the rise (the owner, 30 Dec 2026): this year's, or next year's from 26 December
  (`fees()`), marked with its year; an old year is never shown.
  The membership heading takes its year from the page too. A club website that is slow or down is never mentioned on any page
  (the owner, 31 Dec 2026: that is for the background). With no signal at all (`noSig()`: the phone says so, or Firebase can't be
  reached either) the prices, fixtures and News pages say "No signal just now". If the club changes a page so the app can't read
  it (`miss`), it keeps the last prices and adds "See the latest on the club website", so old prices never stand alone.
- A note's title gives its date, but the posting date is used when the two are over 20 days apart (the club has typed the
  wrong year or month) or the title is over 3 days ahead. Words hidden on the club website stay hidden (`hid`): that site
  has had hidden spam (also words 1px high or wide, or all but see-through). Share on a note that has since dropped off
  the list of 20 (it stays open) still shares it, from the heading and link on the page.
- Prices are matched to the green fees table's own headings, not to the order of its columns; membership shows one year only.
- Every page but Home has the back arrow at the top left, the bottom bar's pages too (the owner looked for it on Fixtures and
  Club Notes, 1 Jan 2027; iPhones have no Back button of their own). It goes back a page, or to Home if there's none before.
- The phone's Back closes a photo or the booking box: `pop()` gives each its own history entry, and `depth` (kept in
  `history.state.d`) tells the app's own arrow whether there's a page to go back to. Taps within 0.35 seconds of a pop-up
  opening or closing, or of a new page opening, are ignored: a double tap on Book, or on Pro Shop & Lessons, used to ring
  the club. Not on Home's top photo, where ten taps open the hidden page.
- `sw.js` waits for the whole page to arrive before using it (4 seconds, then the saved copy): half a page used to show
  blank on a weak signal. The app loads again when it's brought back after 12 hours, so phones pick up new versions, and
  tries the club website again each minute after a failed read. A refresh keeps the place on the page: it is put back
  again once the lettering has loaded (the page is shorter until then).
- The home-screen icon is the club's whole logo, exactly as the club has it (gold swan and lines, brown words) on white:
  the owner's choice (30 Dec 2026), over a green background and over gold words. The browser-tab icon is the swan alone.
  A new icon needs a new file name, but never remove the old ones (`icon-*.png`, `apple-touch-icon.png` now hold the same
  new picture): a phone with an older copy of the app still asks for them, and can't add the app if they're gone. People see it only once they delete the app from the phone and add it again.
- Home opens with the aerial photo, the club's logo in white on it with soft shading behind the words only (so the sunset
  stays bright), then Book A Tee Time and Members' Login side by side below it, then today's list (the owner's choice,
  30 Dec 2026, after trying the name on a white strip above a bare photo). Keep the buttons off the photo.
  Phones under 400px wide drop the flag on that Book button so the words fit.
  Below the photo tiles, the club notes come before the strip of photos.
- The bottom bar is Home, Photos, Fixtures, Notes (it read News until 1 Jan 2027: the page is the club notes; its address
  is still `#/news`, and the count's names keep theirs), More, with Fixtures in the green in the middle (the owner, 30 Dec 2026,
  in place of Book: Home already has Book A Tee Time, and what's on is what people look for). Booking is on Home, Golf
  course, Green fees, Fixtures and More. The page you're on is a soft green tile with a gold line under it (the owner,
  30 Dec 2026: a thin gold line alone was easy to miss beside the green Fixtures button). The tile is drawn behind the
  words (`::before`), so the buttons keep their size; Fixtures itself is unchanged.
- Home's list for today and its photo tiles (the name and the small line under it) have a capital on each word, small
  words too: "€50 Weekends In 2027" (`caps()`; the owner, 30 Dec 2026). The tiles' small lines are 16px (16.5 before), so
  the capitals push no line onto another row on any phone from 320 to 440px wide: check that when a line changes. On the
  Pro Shop tile "Colin O'Gorman" has the second line to himself, under "PGA Professional" (the owner).
- Every heading has a capital on each word, small words too, and "&" for "and", which keeps them shorter: "Club Notes",
  "Contact & Directions" (the owner, 31 Dec 2026). That is the bar at the top of each page, the page's own name under it,
  Club Notes and Find Us on Home, the headings inside the pages ("Winter Hours", "Play & Stay"; the owner, 1 Jan 2027: a
  new heading needs it too) and the tabs on Photos. The buttons on More, every Book A Tee Time and Members' Login button,
  the booking box's title, the Green Fees button on Golf Course and the Pro Shop line in Home's list are in the same
  style, so each says the same as what it opens. Not the headlines of notes (as the club wrote them), full questions ("Can I get a
  handicap?"), the labels in the price table, or buttons that are short instructions ("Call the Pro Shop").
- Today's list shows every day: the driving range, the restaurant, and Pro Shop & Lessons with "Colin O'Gorman, PGA
  Professional" small underneath and "Book A Lesson" level with the middle of the two lines; then the competitions on now
  (`ONNOW`; `home` is a shorter wording for this list). The club website gives no opening hours for the Pro Shop: they go
  in place of "Book A Lesson" if the owner sends them. All five lines fit above the bottom bar on the owner's phone
  (360 x 697), so keep that when changing the photo's height. Each line ends in a small arrow, to show it can be tapped
  (the owner, 30 Dec 2026): slimmer from 360 to 374px wide, none under 360, so the arrow never pushes a line onto two.
  The names are bold, 17px; the gold words beside them lighter and a little smaller, 15.5px (the owner, 31 Dec 2026; the small line 15px).
  Dates read "1 January", with no raised "st" (shown to the owner, not chosen). Names and gold words were both 18px, then 17px: with the arrows
  the list looked crowded on the owner's Samsung S25, which is 360px wide (the owner's idea, 30 Dec 2026; one size smaller
  again was shown and not chosen). At 360px the words now have 25px or more between them. Check a new line at 360px.
- Trackman's logo on Home (`TM`, `icons/trackman-range.webp`; the owner, 30 Dec 2026): the orange and white one, for dark
  backgrounds, with RANGE after it in the same lettering (R, A and N cut from the logo, G made from its C, E drawn to
  match). It is the driving range tile's heading, with the opening time under it (the logo alone was shown and not chosen),
  and the name on the list line. If the club gets Trackman's own "Trackman Range" logo, use that: a new picture needs a new
  file name, in `FILES` in `sw.js` too. If it can't load, both say "Trackman Range" in words. On the list line its width
  leaves 25px or so before "Open Until 9pm" at 360px. On the driving range page it is the heading, in place of "Trackman
  driving range" (the owner, 30 Dec 2026): that page is white, so it is the orange and grey one there
  (`icons/trackman-range-grey.webp`, made the same way from the owner's orange and grey file). `icons/trackman.webp` is the
  logo alone, as the owner sent it: not used now. On Photos it is the driving range's tab, 172px wide (grey on the pale tab,
  white on the green one when it's chosen), and the heading over those photos under All, in grey (the owner, 1 Jan 2027;
  the words, and TRACKMAN alone, were shown and not chosen). On More it is the driving range's button, on two lines
  (`icons/trackman-range-2.webp`, RANGE moved under TRACKMAN; the owner, 1 Jan 2027: on one line the letters were too
  small), 120px wide, and the green reaches further across that photo so the last letters stay clear of the pale roof.
- The tiles' titles on Home are in capitals (the owner, 31 Dec 2026), to match TRACKMAN RANGE; the small lines under them
  keep a capital on each word. They are a little smaller than before, and smaller again on phones under 360px wide, so
  "Members' Area" stays on one line and no title takes three: check a new title at 320 and 360px.
- Designer credit (the owner, 30 Dec 2026): one line at the foot of More, under the club's copyright line. The name only, as
  the owner approved it: no email, phone number or link.
- Home's list keeps the club's own font: the names in lettering like Trackman's were shown and not chosen (30 Dec 2026).
- Home screen tip (the owner, 30 Dec 2026, as on the Munster GAA Fixtures app): a white strip above the bottom bar says how
  to add the app, 2.5 seconds after it opens, until its X is tapped or the app is added (`ww-tip`). The X
  closes it for that visit even on a phone that can't save that (storage blocked or full: `tipOff`; it used to do nothing). Android phones that
  offer their own "add" box get an Add button (`beforeinstallprompt`); others, "from your browser's menu". iPhones are told
  to tap Share, then scroll down to "Add to Home Screen" (`HOWTO`; the More page's box says the same). Where Share is depends
  on the Safari (`SAF`): 26 keeps it behind its ••• button; 27 has no ••• and keeps it behind the three lines beside the web
  address (seen on a real iPhone, 31 Dec 2026, which had been told to tap •••). Check this again when a new iPhone version
  comes out each September. Not shown in the added app, on a computer, inside Facebook's,
  Instagram's or another app's own browser, on More (it has its own box) or on the hidden page. It is kept by address, so it
  shows again at the final address, where anyone who added the app before the move will probably need to add it again.
- 2027 Officers (the owner, 30 Dec 2026): a wide tile, last of Home's tiles, a page with a table of six names
  (`OFFICERS`), and a line on More. Typed in from the club notes of 5 and 26 October 2026: change it each year after the
  AGMs in October (the President serves 2027 and 2028). The ladies' and men's committees (`more`) are under the table, as
  in the 26 October notes (the owner, 30 Dec 2026). `.who` gives the roles the room the names leave, so long ones stay on
  one or two lines. The notes say "Assistant Handicap Secretaries" but name only Nuala Condon. No photo of the officers yet: when the club has one, it goes first on the page and on the tile, in place
  of the evening photo.
- Fixtures page (the owner, 31 Dec 2026: "it just doesn't stand out what's on"; the Lions Club weekend, a week away, filled the
  first screen and what was on was in small print below it). A card each, green "On Now" first (the one ending soonest on top),
  then Book A Tee Time, then gold "Coming Up". Each says when: "Until 1 January", "Last day today" on its last day, "7 to 10
  January". `ONNOW` has `p`, the members' and visitors' prices, and `until`; only an `until` starting "Until" gets "Last day
  today" (the Race's exact last day isn't known, so it reads "Play any day"). While the club website has no list with games to
  come, one line says next year's lists will show, with "Show the 2026 list" as a link: no Gents and Ladies buttons over nothing.
  They come back by themselves with the new list.
- Fixtures' first screen (the owner, 1 Jan 2027: the advert must show on it, as it is easier to sell there): up to three slim cards (`.fl`;
  the owner, 2 Jan 2027: the page had got very long), On Now first, then Coming Up, each with its green or gold banner (the owner
  likes these: a plain list without them was turned down), Book A Tee Time, then the advert, all without scrolling. The rest of each card (the Race's line; the Lions
  Club's days, price and buttons) opens with "More Details" (`op` keeps it open when the page is drawn again). Any after the third, and
  This Week At The Club, go under the advert. An event shows its short name (`home`) here. `gone` on an `ONNOW` line takes it away before its last day.
- "This Week At The Club" on Fixtures (the owner, 31 Dec 2026), under the advert: read by the app from
  the newest club notes, nothing typed in. Each note since July 2026 ends with a heading "This week's events:" and short lists
  under Mixed, Ladies and Gents: `weekList()` reads them, `week()` picks what still counts. The club's own words, with the days
  lifted out in gold. A line goes after its last day; one with no days, or days that don't fit the note's date (typed by hand:
  "21st June" in a July note), goes a week after the note. A line that has its own card is left out: give each new `ONNOW` or
  `EVENTS` entry a `k` that finds it in the list. Nothing left, or no list: no box. Notes with no list keep the last list.
- `EVENTS`: special events typed in from a poster the owner sends (first one: Dungarvan Lions Club Charity Golf Weekend,
  7 to 10 January 2027). On the Fixtures page from `fx` (a gold Coming Up card, then a green On Now one from its first day), and a line in Home's list from `hm` (`home` its name there, `hw` the gold words: the owner's "From 7 January"); on the day(s) that line is
  the day's competition. They go by themselves after the last day. On Fixtures the days and competitions come first, with
  the poster small beside the title (`photos/`; a tap opens it large), so it all shows without scrolling (the owner: a big
  poster hid the details). Booking (the owner): the buttons Book on BRS and Call the Pro Shop, side by side.
  The prize presentation (10 January 2027) has a card of its own (the owner: as a line inside the Lions Club card it was missed):
  `at` its time, `won` the winners, `post` the note with all the results. No booking buttons, and no line on Home (no `hm`).
- Club notes, on News and Home (the latest three), show the date and title only, not the other headings (the owner,
  30 Dec 2026).
- Posts from the club's Facebook page that never went on the club website (`OWN`; the owner, 31 Dec 2026): typed in by hand, each
  under the date it was posted, among the club notes on News and Home. The club's own words, without emojis and hashtags; the
  headline is ours, with a capital on each word (the owner, 1 Jan 2027; the website's own headlines stay as written). Pictures go in `photos/notes/` with a small copy (`-s`, 760 high), and are kept out of Photos (cards and
  posters). A post drops off the list once it is older than the oldest club note there, but its link still opens it. Share sends
  the app's own link (`#/story/900001`), as there is no page on the club website. Never use an id twice. The newest story is the
  large one, and shows only a wide band from the middle of its picture: `y` moves the band when that cuts off the picture's
  words (0 the top, 100 the foot; the club's New Year card has 8).
  These posts have no list of links to their headings, as the website's notes do. The Captain's New Year message (1 Jan 2027, sent by
  the owner) is one, with a course photo copied from `photos/`, set closer together
  (`tight`; the owner found it very long).
  The results and prize presentation notice (2 Jan 2027) is typed out, the presentation first, with the poster under the words.
- New notes (the owner, 1 Jan 2027): a note posted in the last 7 days has a green NEW beside its date, on Notes and Home, until it
  is opened on that phone (by the day it was posted, not the day in its title). A dot on Notes in the bar says there is one not yet
  seen; it goes when the list is opened. Kept on the phone only (`ww-notes`): nothing about who read what goes anywhere.
- The Albatross set for Christmas (`videos/albatross-christmas.mp4`; the owner, 1 Jan 2027): on Bar & Restaurant under Parties &
  Gatherings, silent (it had music), shown by itself from October to January, when Christmas parties are booked and held.
- Santa At The Christmas Scramble (Photos, `ALBUMS`; the owner, 1 Jan 2027): 19 photos lifted from the Santa video, 720 wide, cut above
  its caption (one was left out, with Santa half out of it). `hs` is each photo's height, as they differ.
- Videos (the owner, 1 Jan 2027): a post in `OWN` with `vid` shows its first picture with "Watch The Video"; a tap plays it there
  (`videos/`, MP4, H.264, 720 wide; about 5 MB for a minute and a half). It loads only when tapped, `sw.js` leaves `/videos/` to the
  network (phones ask for a video in pieces), and `redraw()` waits while one is on the page. No music: songs added on Facebook
  are cleared for Facebook only, so the Santa video's was taken off. No Facebook or YouTube player in the page (tracking).
- The driving range's main sponsors (`SPONSORS`; the owner, 31 Dec 2026): at the foot of the Driving Range page, A to Z, as the
  club calls each "a main sponsor"; not on Home. Each is its real sign at the range, cut out of a photo and straightened
  (`photos/sponsors/{id}.webp`, 1080 x 440). A tap opens its page (`#/sponsor/{id}`): the club's own words from Facebook, less
  emojis and hashtags, a button to its website (the address in the post) and a photo (`{id}-bay.webp`). More are on the way from
  the owner: add each to `SPONSORS` in its place, with its two pictures. Kereen (the owner, 1 Jan 2027) has a half-size sign, so it is
  shown half the width (`half:1`, 720 x 638) and comes after all the main ones, whatever its name; the next half-size one goes
  beside it. So the heading is "Our Range Sponsors", no longer "Our Main Sponsors".
  "See Our Range Sponsors", at the top of the page over Directions, goes straight down to them (the owner: they got lost at the
  foot). The owner took "Call for bucket prices" off: no need of it. Each sponsor's sign is also in the range photos (`photos/sign-….webp`, 1500 x 1125, the
  sign in the middle; the owner), last in the scroll at the top of the page and in Photos, all the one size there: add a new sponsor's there too.
- Two pictures from the club's Facebook page (the owner, 31 Dec 2026). "Play. Practice. Improve." (`photos/range-play.webp`) is on
  the Driving Range page over "See every shot", cut to a band with its words showing; not on Home's tile, which has words of its
  own. The Race to St Patrick's Day poster (`photos/race-st-patricks.webp`) is small on its card on Fixtures, as
  the Lions Club one is: `img` and `more` on an `ONNOW` line do this. A tap opens either large. Neither is in Photos.
- Spaces for adverts (`hire()`; the owner, 1 Jan 2027): one pale card with a dashed gold edge, the swan, "Advertisement",
  ADVERTISE HERE and "Contact: +353 58 43216" (the owner: +353, to reach people outside Ireland too; a tap rings it), on
  four pages, best first: Home under today's list, Fixtures under
  Book A Tee Time, Club Notes under the top story, Green Fees under Book A Tee Time. Never more than one on a page, always
  after the club's own button or story. The Driving Range page has only a half-size one (`hire(' half')`; the owner, 1 Jan 2027),
  in the gap beside a half-size sponsor's sign: it goes by itself when a second half-size sponsor fills the gap. A dark green one, as in the GAA app, was shown and not chosen: it looked like a
  booking button. The class isn't called "ad", as ad blockers hide that. A sold advert keeps the "Advertisement" label: the
  advertiser's own picture and link, no ad network. Green Fees has the Park Hotel's Play & Stay, so no rival hotel there.
  GitHub allows adverts so long as they aren't what the site is mainly for: read its rules again before adding more.
- The count (GoatCounter; the owner, 1 Jan 2027, to show advertisers): the club's own account, `westwaterfordgolfclub`, apart
  from the Munster GAA one; the owner holds the login. Numbers at https://westwaterfordgolfclub.goatcounter.com. No cookies,
  nothing personal, nothing to see in the app. It counts each page by its own name (`look()`; not the staff page), the app
  opened from the home screen, and for each advert `advert-home-seen` (half of it on screen for a full second) and
  `advert-home-tapped`, and the same for fixtures, club-notes and green-fees. GoatCounter counts one person once for each in
  8 hours, tells people apart by their connection and browser, and some phones block it, so the numbers run a little low.
  Back in the app after half an hour counts as looking again. Keep the names as they are, or the months can't be compared.
  `goatcounter.js` is GoatCounter's own script, kept here so no other website's code runs on the page; it is left out of
  `FILES` in `sw.js` on purpose (an ad blocker that stops it would stop the app saving itself for no signal).
- The Golf Societies 2027 poster (`photos/societies-2027.webp`; the owner, 1 Jan 2027) is on Societies & Corporate under the two
  buttons, full size so it can be read without a tap, until 30 September 2027 (the owner agreed). The "organiser goes free" offer was
  taken off it (it ended with 2026), and its prices marked "*Monday to Friday prices": the list under it has
  the same three by group size (`SOCIETY`; the club website gives only the one for 17 to 28) and the website's weekend price, which
  stays as it is (the owner). If the website's Monday to Friday price or year changes, its own prices show in place of these.
  No "Club website updated" line on this page or Green Fees (the owner).
  Green Fees has no society prices, only a "Society Rates" button to this page (the owner), so they are in one place.
- `PROMO` (the owner, 31 Dec 2026): cards from posters the owner sends, in the Fixtures cards' style, under the booking button:
  the Sunday Carvery on The Albatross, Colin's offer on the Pro Shop page. A tap opens the poster large; not in Photos. Each goes
  after its `to`: the carvery with the winter hours (`WINTER_TO`), the offer on 31 January 2027, a stand-in. Colin's Christmas
  gift voucher poster was left out as out of date (the owner).
  `PROMO.stock` (the owner, 31 Dec 2026) is one "In Stock" card under In The Shop, so lessons and the offer stay first: the
  Spider Tour-X putters (off after 31 March 2027, a stand-in) and Ryder Cup 2027 (off after it ends, 19 September 2027).
  `tn` is a closer cut for the small picture, `m` a second photo after a tap. The Ryder Cup poster first sent had the 2025
  badge, so the owner sent two photos with the 2027 one: never put the 2025 badge up. The words name no item, as what's
  in the photos may not all be in stock.
- The More page (the owner, 31 Dec 2026: the old list was over two screens long) fits on one screen with
  the app added, on phones from the iPhone SE (375 x 647 inside the app) and 360 x 668 up: keep it so (the owner, 1 Jan 2027).
  The seven rows share the height the phone has (`--row`, 45 to 56px); only very old phones (360 x 568) scroll a little. Two
  buttons to a row, four in each of Play and Visit, six in Members (Code Of Conduct and Golf Ireland share the last row), and Facebook, Instagram,
  X and Website on one line with no heading (it took the room; screen readers still hear "Follow The Club"). Photos, Fixtures and Club notes aren't on it, as they're in the bar below; no hours or par either (on
  Home). Each button has a photo behind it, fading into the green under the words (the owner's idea; a small photo at the side
  was offered and not chosen); Members' Login has the swan. The second value after a photo's name in `L()` places it.
- Golf Ireland app (`golfIreland()`; the owner, 1 Jan 2027): a button on More and in the Members' Area with Golf Ireland's own
  white logo on its own dark blue (#00313f), cut from the owner's screenshot of their app (`icons/golf-ireland.webp`), and
  "Handicap & Scores". It opens the app's page in the phone's store (Google Play or the App Store, the links on
  golfireland.ie/my-golf-app; that page itself on a computer), where Open is: Golf Ireland has set up no link that opens the
  app straight away (looked for 1 Jan 2027). Handicaps and scores stay behind its own login. Not on Home, which is full enough.
  If the logo can't load, its name shows in words, as for Trackman's. On More it is half the width, with only the logo to be
  seen (screen readers still hear "Handicap & Scores").
- Code Of Conduct (`PAGES.conduct`, `#/conduct`; the owner, 1 Jan 2027): for members and visitors, written fresh for the club on
  the same subjects as another club's code, never in its words. Seven headings that open with a tap, all on the first screen; a button
  on More, Membership and Green Fees. Live while the club officers review the app: they have still to approve the wording, above
  all Dress, the last section (it must match the club's constitution) and the Children's Officer. Change it only as they say.
- Home's two buttons have pictures too (the owner, 31 Dec 2026): the golfer in Book A Tee Time, which stays gold (in green it
  faded into the page), and the swan on Members' Login. That swan, there and on the More page, is `icons/swan-pale.png`, the
  pale gold of Home's hours, at 43px (39px on More on the smallest phones): the darker gold at 38px looked muddled to the owner. It shrinks before the words touch it.
- First-time login box (the owner, 31 Dec 2026): BRS doesn't keep members logged in, and nothing here can change that, but
  a phone that saved the password fills it in (it does on the owner's). So the first tap on Members' Login, wherever it is
  (`LOGIN`: Home, More, the Members' area, the booking box), opens `openLogin()`: log in, tap Save, and what to do next time.
  Once its button is tapped (`ww-login`) the login goes straight to BRS; closed any other way, it shows again. Plain words for
  people who aren't techie: "fingerprint, face or PIN", not "biometric". The app never sees a password. "Membership number" is
  the owner's name for BRS's first box; BRS turns away automatic visitors, so its page can't be read from here.
- `ALBUMS` (the owner, 31 Dec 2026): photos the owner sends of one club day, under their own heading, first in Photos under Club
  Days; the photos from the notes come after, as "From The Club Notes". They stay for good (photos from the notes go when the
  notes do). The Past Captains & Presidents Day 2026 is the first: 10 of the 12 sent (one was blurred, one grainy), all
  brightened a little in the same way and nothing else changed. No second News story, as the notes of 12 October tell it
  (`post`: "Read about it" opens them while they're in the app; `skip` keeps their copy of the group photo out of Photos).
  Files are `photos/{id}-01.webp` (1500 wide) with a small `-s` (760 wide). Names go on only when the owner gives them.
- A phone set to bigger text gets smaller words in the bottom bar (`fit()`).
- Lists (More, Members' area, Follow the club): every line ends in an arrow (`arw()`), a plain one for a page in the app,
  an up-and-out one for a line that leaves it (Facebook, Instagram, X, the club website, Members' Login). The word
  "Open" that those lines had read like "Course Open" (the owner, 30 Dec 2026).
- Inside pages: the photo strip at the top is 16:9 on phones (4:3 before), so the page's own words start higher. Green
  fees gives its title, then the prices, then the welcome line and Book A Tee Time: the prices show without scrolling
  on a small phone (the owner, 30 Dec 2026).
- `redraw()` keeps the reader's place (scroll, open questions, galleries) and waits until a pop-up is closed. Not on Home
  with the booking or login box open: Home is drawn again behind it, so "Course Open" can't stay readable there after
  the course has closed (31 Dec 2026).
- `westwaterfordgolf.com` refuses requests that claim to be a browser but aren't: use plain `curl` to read it.

## Is the course open?

- A strip under Home's photo (30 Dec 2026): green Course Open or red Course Closed, with the time and a short note. Only
  Open or Closed: temporary greens and buggies go in the note (the owner). Only today's answer is ever shown; with none it
  says "Is The Course Open? Call the Pro Shop". With no signal it shows the saved answer and says it may have changed. A club
  website that is slow or down is never mentioned here (the owner, 31 Dec 2026: that is for the background, not for people
  to see): it's tried again within a minute or so.
- The club website always comes first (the owner): its page with the slug `course-status` (`CPAGE`; asked for, not made yet
  on 30 Dec 2026) reads the date, Open or Closed, then a note (`webCourse()`). If that has nothing for today, the hidden
  page's answer shows. When the website has today's answer, the hidden page gives no buttons.
  One case apart (31 Dec 2026, from a code check; it can't happen until the website's page exists): the website can't be
  read just now (down, or a weak signal) and all the app has from it is a saved Open. Then a Closed sent from the hidden
  page since (its `t` against the page's `modified`) shows in its place, and the hidden page gives staff its buttons:
  they couldn't reach the website either, and it used to tell them to change it there. An older Closed doesn't count,
  and once the website answers it comes first again.
- A wrong "Open" is the worst mistake, so Open shows only when the website's words plainly say so. Two answers for today,
  "Open from 11", "Open tomorrow", or closed, waterlogged, suspended and so on that isn't about a part of the course ("Back
  nine closed", "Restaurant closed Monday") count as unreadable. So does a time after Open ("Open 11am", "Open – 10.30",
  "Open today at 11", a time on the next line: a delayed opening), "Open: no", and an Open under a line above the dates
  that says the course is closed (a banner such as "COURSE CLOSED"; a question, or a line with "open" in it, is left
  alone). So the page's standing heading must never say closed on its own. Two entries for today with different answers
  are unreadable whichever comes first, with the time on the date's line or on its own. A date typed with no year only
  counts when the page was changed in the last 60 days (else last year's page would read as today's). An unreadable
  entry for today shows no answer, stops the hidden page's Open from showing (its Closed still does), and the hidden
  page says so to staff.
- `readCourse()`: a new Closed shows at once, and so does the website's own Open (it is the final word); an Open from
  the hidden page waits for the website's answer (8 seconds at most). An answer that was asked for before a newer one was sent never replaces it.
- An open app shows a changed status within 10 seconds (`peek()`, on Home and the hidden page only): it reads the hidden
  page's record alone, about 70 letters. A change shows at once if the club website answered in the last 3 minutes (`wAt`),
  or else after a full read that waits for it, as it can take 10 seconds or more. The club website is asked every 2 to 3
  minutes, not every 10 seconds, so a change made there can take that long to show. It also looks at once when someone comes back to the app or
  pulls the page down from the top (iPhone home screen apps have no pull to refresh of their own; nothing shows on screen).
  Until 31 Dec 2026 an open app looked only every 5 minutes: the owner's brother had to close it to see a change. Plain
  reads, not a connection held open: the free plan allows only 100 of those at a time.
- "Checking The Course…" (live 31 Dec 2026, the owner's choice from a mock-up): when the app opens, or comes back to the
  screen more than 2 minutes after it last got an answer, the strip says this until the fresh answer is in (`cChk`, `chk()`;
  about 1 second for an Open, which waits for the website; a Closed needs only Firebase, about 0.4). Before this the saved
  answer showed first, so a morning's Open could show after the course had closed, and each day's first opening said to call
  the Pro Shop for that moment. If the read fails (up to 12 seconds on a weak signal) the saved answer shows with its "No
  signal" line; a phone that says it has no signal gets that at once. Never on the reads a timer makes, so the strip
  doesn't flicker while someone is looking at it. Room is kept for the note the answer will most likely have (`cGuess()`),
  so the photo and the buttons stay where they are.
- The course is asked about first, the fixtures and news after it (`cWeb`, in `refresh()`; the owner, 31 Dec 2026): the club
  website answers in about 1.2 seconds when asked for one thing and 2.4 when asked for three at once, so an Open used to take
  about 2 seconds to show (1.4 to 2.8, timed on the real website). They wait 3 seconds at most, so a slow website can't hold
  up the news, and the saved ones show meanwhile. So call `readCourse()` before `refresh()`, never after.
- If a send fails after staff have left the hidden page, it says so when they go back, with what they picked and typed.
- The hidden page, `#/status`: opened from the Club Dashboard (see there), which ten quick taps on the photo at the top of
  Home, or on the swan at the top right of another page, open. Not linked anywhere. Staff sign in once on each phone. The ten taps are not the protection: the login is.
- Time updated (the owner, 31 Dec 2026): a box on the hidden page, filled with the time now and keeping up with it until it's
  changed. An earlier time (the course was checked at 6:30, put in at 8) shows as "Updated 6:30am". A later one, today only,
  holds the answer back (`held`) and it goes up by itself then; until then Home says to call the Pro Shop, and the hidden
  page says "Set for 6:30am". A later time is refused while the app shows an answer, as it would take that down.
- `LIVE`: the club's own Firebase project `west-waterford-golf-club` (Realtime Database, europe-west1; free plan), apart
  from Munster GAA's. The web key is public by design. One record, `/course`: `s` open or shut, `n` note (80 letters at
  most), `t` server time, and `u` the time people see (`06:30`, Irish time), only sent when it was set by hand. Rules:
  anyone reads `/course`; only a signed-in login writes it, checked field by field; nothing but it, `/board`, `/log` and `/pics` (all below) can be read or written.
  The owner added the rule for `u` in the Firebase console on 31 Dec 2026; without it the database refuses a time set by hand. Logins are made by the owner in the Firebase console, one for each person; sign-up is
  switched off and must stay off (checked 30 Dec 2026: any login can change the status).
- The login is kept in the phone's storage for the app's address (`ww-auth`): when the app moves to its final address,
  staff sign in again. The page won't work inside another website's page.

## Club Dashboard (`#/dash`)

- So staff can change the app when the owner isn't available (the owner's idea, 2 Jan 2027). Ten taps, then the same login
  as Course Status; anyone with a login can do all three (the owner): Course Status, Notice On Home, Fixtures Cards. Not
  counted, and not linked anywhere. Words, dates and one poster a card (below), so nobody can break the app.
- Notice: a headline, a few words and a last day (two months at most). It shows on Home above today's list until then.
- Cards: staff add their own (12 at most), and change or hide the app's own (`ONNOW`, `EVENTS`). A card's key is made from
  its title `t` (`bKey`): change that title and a change or a "hide" made by staff no longer applies to it. A changed card
  takes the place of the app's own; its poster stays only while its days and time are the same. `onNow()` and `events()`
  leave out hidden and changed ones, and `bCards()` gives the staff's.
  Before adding or changing a card in the code, look at what staff have put up (`/board.json`), so nothing shows twice.
- One Firebase record, `/board`: `r` goes up by one each time (the rules refuse anything else, so two people at once can't
  write over each other: the second is read again and tried once more), `t` server time, `l` what was done, `s` the board now
  and `p` the one before, for Undo (one step; never for Course Status, as an old "Open" is the worst mistake). `s` and `p`
  are text, checked field by field when read (`bClean`), so a bad record is ignored and the app always opens. Old notices and
  cards are cleared out at the next save. Anyone reads it; only a login writes it, and it can't be deleted.
- Recent Changes (`#/dash/log`; the owner's wish, 2 Jan 2027: which login made a change): each change, Course Status too, is
  sent in one go with a line in `/log` (`both()`, a PATCH at the top of the database), so both are saved or neither. A line: `t`
  server time, `e` the login's email (the rules check it against the login's own, so it can't be made up), `k` c course, n
  notice, f card, u undo, `l` what was done, `d` the words. Lines can only be added. Only signed-in staff can read `/log`:
  never put an email in `/course` or `/board`, which everyone can read. The newest 50 show, and none are kept on the phone.
  If the line is refused, a course change is sent without it: a Closed must always get through.
- `/board` is read when the app opens or comes back, and every half minute on Home and Fixtures. Saved, so it shows with no signal.

- Posters (the owner's wish, 2 Jan 2027): staff can put one picture on a card. `shrink()` draws it again on their phone, 1080
  wide at most and about 300 KB (which also drops where a photo was taken), and it's sent in the same go as the card, to
  `/pics/{name}`: on the free plan (Firebase's own file storage needs the paid one), and apart from `/board`, which every phone
  reads each half minute. A picture never changes under its name, so each phone fetches it once and keeps it (`club-posters`, a
  store `sw.js` leaves alone). One no card uses, nor Undo would bring back, is deleted at the next save. Anyone can read a
  poster by its name; only a login adds one. `i:'none'` on a card: staff took the app's own poster off.
- From the code check of 2 Jan 2027: before an Open is sent, `newClosed()` reads the record again, and stops once if somebody has
  set Closed since the page was opened (a second tap sends it; a Closed is never held up). A card of the app's own that staff
  end early goes to Hidden at the next save, or clearing it out would bring the app's own back. What's typed stays if the
  login has ended, and signing out can't be undone by a renewal on its way.

## Waiting on the club

- A Course Status page on the club website, and who updates it each morning.
- The last day of the Race to St Patrick's Day (`ONNOW` has 14 March 2027; the notes say only "mid-March").
- The last day of Colin's Qi4D woods offer (`PROMO` has 31 January 2027; the poster gives none).
- When the Spider Tour-X putters should come off (`PROMO` has 31 March 2027).
- Whether the €25 course levy is on top of the €500 new member price. The Albatross's hours after the winter. The Albatross's
  hours for 1 to 3 January 2027 (`SPECIAL`): from 10am is from the notes of 20 December; the club's later poster stops at the 31st.
- Allowing the app's address to show the website's photos.

## Testing

Block goatcounter.com in every test, and in any look at the live app, so tests are never counted (localhost never is).
Playwright with a local web server, with westwaterfordgolf.com, the Firebase database and googleapis.com mocked: never write to
the real `/course` in a test. The rules and sign-in can be tried on Google's Firebase emulator (`firebase-tools` 14). `?today=YYYY-MM-DD` sets the date on localhost only.
