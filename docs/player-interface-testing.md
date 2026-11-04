# Player interface verification

Run the five-region player-interface matrix from the repository root:

```bash
npm run verify:player-interfaces
```

The command builds the API, forces the in-memory store, removes `DATABASE_URL` from the test process, and writes timestamped JSON and Markdown summaries under `artifacts/player-interface/`. It exits non-zero when a release-blocking check fails. Full Suite payloads, access tokens, passwords, and email verification codes are never written to the reports.

Useful options can be passed to the underlying driver:

```bash
node scripts/verify-player-interfaces.mjs --report-dir artifacts/player-interface
node scripts/verify-player-interfaces.mjs --suite-base https://suite-api.haruki.seiunx.com/public
```

The default run checks the current leaderboard and player detail by rank, plus invalid-region, invalid-rank, and unauthenticated requests. To include specific player profiles and Suite coverage, pass a local JSON file with `--cases`. Use the ignored `.runtime/` directory for the file.

```bash
npm run verify:player-interfaces -- --cases .runtime/player-interface-cases.json
```

Each case has a `region`, a numeric `uid` stored as a string, and a `role` of `ranking`, `suite`, or `source-gap`. Ranking cases also require `baseline.eventId` as a string and `baseline.rank` as a positive integer. The verifier checks the current event first and reports when the event differs from the baseline. The generated local reports contain the identifiers supplied for these cases.

An upstream profile `404` means that the player has not uploaded data to the public database or has not enabled public access. The report records this as `expected-missing`, not as an invalid UID or a release failure. TW/KR Suite gaps confirmed against Moesekai's Haruki Suite dependency are recorded as `known-source-gap` and are not backfilled from another region.
