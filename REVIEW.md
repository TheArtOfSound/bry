# Independent review agenda

BRY seeks critical assessment, not endorsements.

Start with [research note 001](research/RESEARCH-NOTE-001.md), the [public experiment](experiments/quote/README.md), [related work](research/RELATED-WORK.md) and the proposed [evaluation protocol](research/EVALUATION.md).

## Questions for reviewers

- Are the intended behavioral guarantees precisely specified and falsifiable?
- Which properties can be established for restricted computation, and which require runtime checks or remain undecidable?
- What existing programming languages, formal methods and software-change verification systems address comparable problems?
- How should equivalent implementations be compared without disadvantaging established tools?
- Which assumptions, trusted components, failure modes and limitations must be made explicit?

## Evidence standard

Future technical releases should identify their exact version, supported domain, reproducible commands, dependencies, test inputs, expected outputs, negative cases and known limitations. A passing test suite is not a universal proof or independent security audit.

The present experiment can be independently checked for reference arithmetic and report consistency. It does not enable independent execution or review of the complete compiler.

## Public discussion

Open a repository issue with a focused question or critique. Include references and reproducible evidence when available. Do not post secrets, private customer information or unreleased third-party material.
