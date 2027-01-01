# West Waterford Golf Club app

One page (`index.html`), no build step. It installs to a phone's home screen and opens with no signal.

**Updates by itself from westwaterfordgolf.com:** club notes, the week's events from the notes, green fees, membership prices, fixtures.
`seed.json` is the copy it starts with.

**Changed by hand, at the top of the script in `index.html`:** booking links, phone and email, The Albatross's hours
(`HOURS`, `SPECIAL`; after `WINTER_TO` the app says "Call for hours"), the open events under today's date (`ONNOW`,
each with its own last day), and the club's officers (`OFFICERS`, once a year after the AGMs in October).

**Photos** are in `photos/`: each has a large copy and a small one (`-s`), listed in `PH` with its caption.
Those in `photos/notes/` have a small copy too. The club website doesn't let other sites show its photos, so photos in new notes appear only once the club
allows the app's address there. Until then they are left out; those in the notes up to December 2026 are kept in `photos/notes/`.
A photo set to 0 under `imgs` in `seed.json` is left out (none are at present).

**Going live:** change `VERSION` in `sw.js` each time, so phones pick up the new files. A photo that is replaced needs a new
file name: phones keep the photos they already have.

Visitor count: GoatCounter, no cookies, nothing personal. `goatcounter.js` is its own script (ISC licence).

Font: Alegreya Sans, SIL Open Font License.
