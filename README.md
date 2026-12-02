# BRY

**A programming language and research project for verifiably controlled computation.**

Developed under Qira LLC · [Project website](https://imagineqira.com/code/) · [Public research note](research/RESEARCH-NOTE-001.md)

Software is becoming easier to generate and modify. Establishing that it behaves as intended remains a separate engineering challenge.

BRY explores a programming model in which computational behavior, explicit constraints and verification are central to the development process.

**AI proposes. BRY evaluates.**

## Start here

| Resource | Purpose |
| --- | --- |
| [Research note 001](research/RESEARCH-NOTE-001.md) | Preliminary research problem, experiment, interpretation and limitations |
| [Reproduce the quote experiment](experiments/quote/README.md) | Public source, accepted/refused reports and independent arithmetic checker |
| [Related work](research/RELATED-WORK.md) | Initial technical landscape and prior-work questions |
| [Evaluation protocol](research/EVALUATION.md) | Matched comparisons and falsifiable success criteria |
| [Public provenance](ORIGINS.md) | Dated, verified public milestones |
| [Review agenda](REVIEW.md) | Invitation for rigorous external criticism |

## Project status

BRY is experimental. This repository is the public project index, established on December 2, 2026. It contains a small reproducible public experiment and preliminary research documentation, not a complete compiler distribution.

A public quote example reports acceptance across 231 declared input pairs and refusal of a conflicting reference at (1,0). The included checker independently reproduces the arithmetic and checks the reports, not the compiler. The reports are unsigned.

BRY does not claim universal program correctness, superiority to established languages, or suitability for safety-critical use.

## Independent review

We welcome technically rigorous criticism from programming-language, compiler, formal-methods and software-security practitioners. Use [repository issues](https://github.com/TheArtOfSound/bry/issues) for public discussion, questions and non-sensitive feedback.

The full engineering repository, unreleased research and commercial infrastructure are not included. See [Rights and disclosure](RIGHTS.md), [Security](SECURITY.md) and [citation metadata](CITATION.cff). Public attribution is not patent protection or a claim of scientific priority.
