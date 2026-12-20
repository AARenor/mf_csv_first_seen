# First Seen, Line by Line

[![make.fun · Fastest CSV Dedupe Sprint in Node](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/AARenor/mf_csv_first_seen/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/AARenor/mf_csv_first_seen/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

## Run with Node 22

- `node main.ts` writes the exact `main.mjs` bytes to `/output/entry.txt` for the text gate.
- `node main.mjs` deduplicates directly: put exactly one `.in` file in `/input` and provide a writable `/output` directory. For `/input/<id>.in`, it writes `/output/<id>.out`.

The first line is the header and isn't added to the set of data rows. The deduper reads chunks and writes accepted rows in batches. The set retains the distinct data rows, not a second copy of the input or output.

The brief leaves CRLF, encoding, and empty input unspecified. This entry treats LF as the sole delimiter and preserves every other byte, including CR. The internal `latin1` mapping is reversible, so UTF-8 and other non-ASCII bytes pass through without decoding or normalization. An empty input yields an empty output. A final LF terminates a line; it doesn't introduce another line at EOF. The deduper skips one trailing zero-length data line, not all trailing blank lines, then applies normal deduplication to the rest. Quoted newlines aren't parsed.
