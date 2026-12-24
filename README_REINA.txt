REINA — THE QUEEN
Version: 1.0.0 (initial conversion build)

This is a separate REINA copy based on the supplied ROYALX COMIEX Champagne Gold Elite v3 archive.
The original ROYALX ZIP was not modified.

Included in this build:
- REINA branding and Japanese Samurai Luxury / black-and-gold styling.
- The exact user-approved hero artwork at assets/reina-hero.png.
- Mechanical combination lock UI: drag the circular dial to select digits; four-digit PIN setup and confirmation; SHA-256 PIN hash storage; Lock ON/OFF setting.
- Existing Performers profile gallery and 50 preset names/cards from the source app.
- COMIEX with the existing 16 Indian starter profiles plus 6 additional editable Indian profile entries (22 total), and existing International and Parody profiles.
- Existing source modules retained where not explicitly excluded, including Games, Queen's Guess, video/subtitle features, library and backup functions.
- Separate localStorage / IndexedDB namespaces for REINA to avoid intentionally sharing storage keys with ROYALX.
- Queen Maker, Business Tycoon, Graphics Studio and Royal Queen pages are hidden from the REINA interface.

Important limitations:
- This is an initial conversion build, not a complete implementation of every proposed REINA feature. New dedicated media dashboard subsections, full custom banners for every section, complete navigation redesign and Android device testing remain to be completed.
- User-added browser data and portraits stored in ROYALX's browser storage are not automatically copied into REINA.
- The six additional Indian COMIEX entries are starter profile placeholders, not a verified popularity ranking.
- Test on a local web server or static hosting; service workers and some browser APIs do not work from file://.
- The mechanical lock is a browser-side app gate, not Android-level encryption. Protect the device and host securely; do not treat it as a replacement for OS security.
- PIN hash uses Web Crypto SHA-256. The lock should be tested on the target Android browser before relying on it.

Run:
1. Extract this ZIP.
2. Serve the extracted folder over HTTPS or localhost.
3. Open index.html.
4. On first launch, create a four-digit combination by holding and dragging the dial; repeat it to confirm.
5. Use Settings → Lock to enable or disable the lock.
