# Related work and preliminary landscape

This is an initial technical literature map, not an exhaustive prior-art search or legal opinion.

| Work | Relevant contribution | Question for BRY |
| --- | --- | --- |
| George C. Necula, [Proof-Carrying Code](https://doi.org/10.1145/263699.263712), POPL 1997 | Verifiable safety evidence accompanying executable code | What must be checked before accepting an artifact? |
| [Dafny reference manual](https://dafny.org/dafny/DafnyRef/DafnyRef) | Programming with formal specifications and verification | Can the same behavioral contract be expressed and established with comparable effort? |
| [Alive2: Bounded Translation Validation for LLVM](https://doi.org/10.1145/3453483.3454030), PLDI 2021 | Bounded verification of compiler IR transformations | What behavioral equivalence or change relations are actually established? |
| Leonardo de Moura and Nikolaj Bjørner, [Z3: An Efficient SMT Solver](https://www.microsoft.com/en-us/research/publication/z3-an-efficient-smt-solver/), TACAS 2008 | Satisfiability modulo theories | How do solver-backed alternatives compare on matched requirements? |
| [Unison: The big idea](https://www.unison-lang.org/docs/the-big-idea/) | Content-addressed code | What should identify a computation across changes? |
| [Formalization and Verification of Behavioral Correctness of Dynamic Software Updates](https://www.sciencedirect.com/science/article/pii/S1571066113000157), 2013 | Behavioral correctness of software updates | How do existing update-verification methods address permitted behavior? |

No claim is made that BRY invented formal verification, content addressing, proof-gated execution or software-update verification. A complete literature and patent review must investigate overlapping claims, including related work that may invalidate the project's novelty hypothesis.

Research comparison should separate language convenience, supported semantics, verification strength, computational performance, operational enforcement and trusted assumptions.
