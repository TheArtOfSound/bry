# Public bounded quote experiment

Captured from the existing public BRY service on 2026-12-02 at 12:35 UTC.

## Reproduce

Use Node.js 22 or later. No npm dependencies or accounts are needed for the archived check.

    node experiments/quote/check.mjs

To request fresh reports from the hosted service:

    node experiments/quote/check.mjs --live

A changed example or report schema may cause the pinned check to refuse; record that separately rather than modifying the archived evidence.

- [Accepted live report](https://imagineqira.com/code/evidence.json?example=quote)
- [Refused live report](https://imagineqira.com/code/evidence.json?example=quote&case=mismatch)
- [Public examples](https://imagineqira.com/code/examples.json)
- [Public builder](https://imagineqira.com/code/build/)

The source is exactly the public quote example, without a trailing newline (the report records its source hash). The two archived JSON reports are the captured public response bodies, reserialized for readability.

Expected output: 231 domain points, 220 disagreements between the two arithmetic references, first mismatch at (1,0), expected 800, actual 900, and six invalid-report mutations refused.

The checker independently enumerates mathematical reference values and tests report consistency. It does not execute BRY bytecode or independently authenticate an unsigned server report. This is an evaluation fixture, not a security certification or benchmark demonstrating superiority.
