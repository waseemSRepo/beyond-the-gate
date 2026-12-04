# Recorded stories

A stop plays a recording instead of the computer voice when this file exists:

    audio/<language>/<stop id>.mp3        e.g. audio/ar/damascus.mp3

To add one:

1. Save the original as `audio/originals/<language>/<stop id>.wav` (16-bit PCM, mono or stereo).
2. Run `npm run audio`. It writes the small `.mp3` next to the others (48 kbps, about 6 KB per second).

No code or list to update. A stop with no recording in the visitor's language is read by the computer voice.
The originals are kept in the project but are not served to visitors.

Languages: `ar`, `en` (the file names in `lang/`).

Stop ids: `damascus`, `kaak`, `qattanin`, `qibli` (Salah al-Din), `dome`, `domeShort`, `sabil`, `asr`, `asrLate`,
`jaffa`, `citadel`, `cqroad`, `sepulchre`, `hummus`, `muristan`, `via`, `back`.

Food places (the story of the place, told by anyone connected to it): `kaak`, `hummus`, `falafel`, `mutabbaq`, `juice`, `coffee`, `knafeh`, `sesame`.
The first 20 seconds of a food place's recording are also its teaser on the "where to eat" cards.
The storyteller's photo is `photos/storytellers/<place id>.jpg` (square, small); without one the card shows an icon.
