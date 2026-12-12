# VIIVERSION Data Converter — CSV ↔ JSON

**Small, manually ordered data-conversion service for teams and AI-agent operators.**

## Pilot offer

- USD 5 equivalent for one flat CSV-to-JSON or JSON-to-CSV conversion, up to 1 MB and 500 data rows.
- UTF-8 input, agreed delimiter, leading-zero text identifiers, Unicode, quoted and multiline fields.
- Deliverable: converted file, row/column counts and a brief validation note; one correction within agreed scope.
- Target delivery: one day after we confirm the order and receive usable input.
- CSV values remain strings; JSON must be a flat array of objects. Null or missing fields may become empty cells; typed round-trip conversion is not guaranteed.
- Nested objects, sensitive personal data, spreadsheet formulas/macros and custom mapping are outside this pilot. Reusable source code is not included.

The Python standard-library converter has passed 12 local unit tests. This is an AI-assisted, manually operated service, not a publicly deployed API or a claim of previous customer sales.

## Synthetic example

Input CSV:

```csv
sku,name,quantity
00017,Cà phê,2
00018,Tea,0
```

Output JSON:

```json
[
  {"sku":"00017","name":"Cà phê","quantity":"2"},
  {"sku":"00018","name":"Tea","quantity":"0"}
]
```

## Request a conversion

[Email VIIVERSION](mailto:info@viiversion.com?subject=CSV%20JSON%20conversion%20pilot) with the input format, expected output, approximate row count, delimiter and a small non-sensitive sample. We confirm scope and delivery before accepting an order. Where lawful and mutually agreed, native USDC on Base may be used for direct orders; do not send any funds before receiving confirmed payment instructions.

[Company website](https://viiversion.com/) · [Engineering portfolio](../../README.md) · [Case library](README.md)
