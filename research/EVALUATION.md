# Proposed comparative evaluation protocol

Status: preregistration-style working protocol, not a completed benchmark.

## Primary hypothesis

Within an explicitly supported computational profile, BRY may reduce the implementation and maintenance effort required to establish a declared behavioral contract without weakening its guarantees.

## Controls

Compare identical input domains, requirements, arithmetic semantics, error handling and threat models. Use ordinary Python as a functional baseline and Python with a suitable formal verifier as a stronger baseline; include Dafny when the profile permits. Do not count a solver timeout as success. Keep requirement authorship separate from candidate implementation.

## Workloads

1. Exact pricing computations with integer arithmetic.
2. Conditional pricing rules and threshold changes.
3. Bounded state conservation and disabled transitions.
4. Changes that violate a declared requirement, including boundary cases.
5. Unsupported operations and resource-limit exhaustion.

For each workload record the source, reference specification, artifact identity, expected decision, counterexamples and verification assumptions. Include both valid and invalid candidates.

## Measurements

Report specification and integration effort, correctness of decisions, false acceptances/refusals, unsupported cases, wall time, memory and execution overhead. Separate setup and compilation from verification time. Pin tool versions and repeat timing measurements. Do not infer universal correctness from sample checks.

## Success criteria

For a supported workload, all known violating candidates must be rejected and valid candidates accepted, with any unknown result explicitly reported. Establish equivalence of guarantees before comparing cost. An advantage requires repeatable measurements, not raw test counts. Publish results even when a competing approach is superior.

The first public quote demonstration is a preliminary sanity check and does not establish comparative superiority.
