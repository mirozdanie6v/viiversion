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

## Worked example — synthetic product data

This example demonstrates the file and validation note a customer can expect. It is synthetic, not a past client order. The example was converted and round-trip checked using Python's standard-library CSV/JSON tools on 12 December 2026.

Input CSV (UTF-8, comma delimiter, LF line endings):

```csv
sku,name,note,quantity
00017,Cà phê,"Sample, quoted ""text""",2
00018,Чай,"Line 1
Line 2",0
00019,Tea,,7
```

Output JSON (UTF-8):

```json
[
  {
    "sku": "00017",
    "name": "Cà phê",
    "note": "Sample, quoted \"text\"",
    "quantity": "2"
  },
  {
    "sku": "00018",
    "name": "Чай",
    "note": "Line 1\nLine 2",
    "quantity": "0"
  },
  {
    "sku": "00019",
    "name": "Tea",
    "note": "",
    "quantity": "7"
  }
]
```

### Validation note

| Check | Result |
| --- | --- |
| Data records | 3 input / 3 output |
| Fields | 4 input / 4 output |
| Leading-zero identifier | Preserved |
| Unicode | Preserved |
| Embedded comma, quotation marks and newline | Preserved |
| Empty cell | Preserved as an empty string |
| CSV → JSON → CSV byte-for-byte comparison | PASS for this synthetic input |

All CSV values remain strings. This example does not imply lossless round trips for mixed-type JSON, arbitrary whitespace, other encodings or other CSV conventions.

For reproducibility, the original LF-terminated input was 110 bytes, SHA-256 `b80929ced4b387b1f4055b6629675f607409bc641f40aa9707bdc240582bcd50`. The output shown (two-space indent and final LF) was 300 bytes, SHA-256 `e4093e7f3c5fe13dc1d4dac2d9f019ae6c82c2b645e70938b07ae62bd70c893f`.

## Request a conversion

[Email VIIVERSION](mailto:info@viiversion.com?subject=CSV%20JSON%20conversion%20pilot) with the input format, expected output, approximate row count, delimiter and a small non-sensitive sample. We confirm scope and delivery before accepting an order. Where lawful and mutually agreed, native USDC on Base may be used for direct orders; do not send any funds before receiving confirmed payment instructions.

[Company website](https://viiversion.com/) · [Engineering portfolio](../../README.md) · [Case library](README.md)
