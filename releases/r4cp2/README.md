# Cardiovascular physiology — R4–CP2

Checkpoint dated 25 December 2026. This integrates the supplied CP10C HTML (SHA-256 `7369fe8a0bceea50b00455c6b08e091f1169959c023c4d1c0d93c2eb2e6d9d77`) with the R4-CP1 branch (`596a29670528b451cd88f81dd1cfc60afc4c14bd`). The uploaded originals are unchanged.

## Changes

- Preserve CP10C named navigation, 25 modules and 17 sections; disable navigation beyond the first/last section.
- Apply 23 exact, conflict-checked scientific test revisions in RU/EN/KZ (69 records), R4 assessment audio controls and its three Kazakh audio excerpts.
- Add original author welcome videos with their original soundtracks. The author confirmed 01=RU, 02=EN, 03=KZ. Voice and lip movement remain within the same source recording, at original speed. No voice was cloned or regenerated.
- Add 25 distinct fictional patient portraits, labelled synthetic, to the patient gallery and existing six-stage patient interactions. Patient questions, branching feedback and saved progress are preserved.
- Fix learning pathway localisation and the echocardiography result text in EN/KZ. Preserve all original anatomy images and media byte for byte.
- Stop active narration immediately when a hash route changes.

## Use

The offline HTML in `offline/` opens directly in a current browser and embeds all media; no server or login is needed. The distribution in `dist/` uses a static web server. For development run `npm ci`, `node build.cjs`, then `node --expose-gc test.cjs`.

## Verification and remaining work

See `audit/verification.json` for executed tests: 1275 rendered language routes, 450 patient-stage interactions, 3 original welcome recordings, 500 tests and 600 case/mechanism items per language, 8 anatomy illustrations. All 26 CP10C media files retain identical bytes. The English Cyrillic scan has no remaining flags among the tested initial lesson views; this is not proof of linguistic perfection in every interaction state.

This is a substantive integration checkpoint, not a claim that every paragraph and every translation has received an independent final expert review. Lesson text-to-speech still depends on device voices, and its generic avatar motion does not have precise generated lip synchronisation. The original welcome videos do preserve their recorded synchronisation. Mobile physical-device testing and full scientific/terminological review remain necessary before declaring a final edition.
