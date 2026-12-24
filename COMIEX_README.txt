ROYALX COMIEX — Champagne Gold Elite

This build includes a COMIEX-only full-screen section. The standalone Scene/Particle 3D controls panel has been removed from the app page; Queen Maker remains intact.

COMIEX uses its own IndexedDB database (royalx_porn_comics_v1) and separate file store. The fresh-install seed contains 30 fictional adult-character profile placeholders (16 Indian-inspired, 7 international-inspired, 7 parody-inspired). Existing COMIEX records are retained on update; this build does not delete prior records.

Features available in this build include character search/filter, two-column portrait cards, add/edit/delete profile, per-profile Choose Image (Google Images search), Paste Image (clipboard where supported, with paste fallback), local image import, favourites, pin/hide/archive, full profile view, comic import (PDF/image), comic assignment/editing, comic favourites, reading, series management, COMIEX PIN gate, backup/restore and storage reporting.

Important limitations: the built-in character names are fictional starter profiles, not a verified list of famous comic characters. No copyrighted character artwork or comic covers are bundled. PDF cover thumbnails are not automatically generated; imported image comics can serve as their own cover. Clipboard image reading depends on browser HTTPS/permissions. The PIN gate is not encryption; export backups regularly.

Preservation: no existing ROYALX application data database is migrated, reset or cleared by this module. Existing browser data remains in the browser profile. Keep the original ZIP as a backup before replacing files.


COMIEX interaction hotfix (v2.2.0): click handling is delegated at document level in capture phase so dynamically rendered controls continue to respond. Choose Image now always shows the image-import instructions and targets the selected profile. Comic import picker is attached to the document, supports PDF and common image formats, assigns imports to the currently open character/series when applicable, validates formats, reports cancellation/errors, and saves each selected file in COMIEX IndexedDB. Static checks only; still validate on the target Android/Samsung Internet installation.
