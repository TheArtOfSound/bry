# BRY research note 001 — Evidence for constrained computation

**Qira LLC · 2026-12-02 · Preliminary public research note**

## Abstract

BRY investigates whether explicit behavioral specifications and inspectable verification evidence can reduce the cost of establishing confidence in software. This note describes a small public experiment, not a general-purpose proof system or a claim of novelty. A two-input price computation is compared with an independent arithmetic requirement over a finite integer domain. A deliberately incompatible requirement supplies a negative control. The public service reported acceptance for the compatible requirement and refusal for the incompatible requirement. An accompanying checker independently enumerates the reference domain and reproduces the reported counterexample. It does not independently execute the BRY compiler.

## Problem and research hypothesis

A successful build does not establish that software satisfies the intended requirements. The hypothesis is that expressing bounded behavioral requirements directly in a development workflow can make disagreements easier to detect and explain. The appropriate comparison is against mature verification-equipped alternatives, not an untested implementation in another language.

## Experiment

Define the independent reference requirement in integer cents:

    R(a,b) = 900a + 300b
    a in {0,...,20}; b in {0,...,10}

The domain contains (20+1)(10+1) = 231 pairs. The publicly available BRY example has the same intended expression. A negative reference changes the first coefficient to 800. At (1,0), the latter expects 800 and the application expression yields 900.

The service returned HTTP 200 for both requests on December 2, 2026. The compatible report states that 231 inputs were checked using EXHAUSTIVE_GRID_ORACLE. The negative report refuses the candidate and identifies (1,0) as the witness. The public checker recomputes the reference arithmetic over all 231 pairs, finding 220 pairs where the two references differ.

[Artifact and reproduction instructions](../experiments/quote/README.md) · [Archived acceptance](../experiments/quote/accepted.json) · [Archived refusal](../experiments/quote/refused.json)

## Interpretation and limits

The example establishes a small observable behavior of the hosted service. The reports are unsigned; their hashes identify reported artifacts but do not authenticate the server's execution. The archived checker verifies consistency of the published source identifier, decision and independent reference calculations, not the correctness of the private compiler. A stronger replication must execute a reviewable compiler/runtime and test its intermediate behavior. General program correctness, memory safety, authorization, privacy, performance superiority and production security are not established.

## Research program

A useful follow-up will use independently specified contracts, adversarial mutations, an explicit trusted computing base, reproducible workloads and matched comparisons with verification-equipped alternatives. Publish failures, unsupported cases and resource limits as well as successes. The scientific question is whether BRY reduces the cost or complexity of obtaining the *same specified guarantee*. A negative result must remain publishable.

See [related work](RELATED-WORK.md) and [evaluation protocol](EVALUATION.md). This note intentionally excludes unpublished implementation mechanisms pending disclosure review. It is not peer-reviewed and is not a patent filing.
