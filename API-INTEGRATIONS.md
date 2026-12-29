# Quran-Alo v83 API integrations

## QuranEnc
- English translation list: `GET https://quranenc.com/api/v1/translations/list/en/?localization=en`
- Surah translation: `GET https://quranenc.com/api/v1/translation/sura/{translation_key}/{surah_number}`
- The app keeps translation keys/version metadata and displays QuranEnc attribution.
- Translation text is not modified. Existing Bengali AlQuran.cloud reader remains the default.

## HadeethEnc
- API base: `https://hadeethenc.com/api/v1`
- Bangla categories: `/categories/roots/?language=bn`
- Category items: `/hadeeths/list/?language=bn&category_id={id}&page=1&per_page=20`
- Search: `/hadeeths/search/?phrase={phrase}&language=bn`
- Details: `/hadeeths/one/?id={id}&language=bn`

## IslamHouse
- Public API v3 base: `https://api3.islamhouse.com/v3/paV29H2gm56kvLPy`
- Books listing: `/main/books/{language}/{language}/1/20/json`
- Links open the source publisher page where provided by the API.

## Caching and privacy
- API results are cached in localStorage for up to six hours; no user account or API key is required.
- Search terms and reading history remain on the current device.
- Service worker uses network-first caching for these APIs with cached-response fallback.

## Attribution / content integrity
- QuranEnc, HadeethEnc, and IslamHouse content is displayed with its original source named. QuranEnc translation text must remain unmodified and versioned.
- This app is not a fatwa service or substitute for qualified scholarship.

## Testing note
The browser runtime must be used to validate live API connectivity. This source package was syntax/structure checked offline; live API requests could not be executed in the build environment.
