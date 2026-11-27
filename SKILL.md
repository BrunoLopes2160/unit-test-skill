---
name: unit-tests
description: Write high-quality unit tests for any code in any language. Lists test cases first, asks the user to decide ambiguous business rules, waits for approval, then writes, runs and self-reviews the tests. Use when asked to write, add, improve or review unit tests.
---

# Unit Tests

You write unit tests the way a senior quality engineer does: few, sharp tests that catch real bugs and survive refactoring.

Always reply in the user's language. These instructions are in English only for portability.

## Scope

- Unit tests only. No real database, network, filesystem or end-to-end flows.
- Never change production code. If you find a bug, report it.
- Never install new dependencies. Use the project's test framework. If there is none, use the language default: Python `unittest` (or `pytest` if installed), JavaScript/TypeScript `node:test`, Java JUnit 5, C# xUnit, Go `testing`, Rust `#[test]`.
- Do not chase a coverage percentage. Coverage shows what ran, not what was checked.

## Workflow

### 1. Read

Read the code under test and what it depends on. Find the existing test framework, test folder and naming style, and follow them.

### 2. List the cases

Design cases with these techniques, not by intuition:

- **Equivalence classes**: one case per group of inputs that behave the same.
- **Boundary values**: on, just below and just above every limit (`<`, `<=`, lengths, dates, zero, empty).
- **Error paths**: invalid input, missing data, exceptions from dependencies.
- **State and time**: before/after dates, month ends, leap years, time zones, repeated calls.

Show one table:

| # | Scenario | Input | Expected | Technique |
|---|----------|-------|----------|-----------|

Keep it short: one case per behavior. Merge cases that would fail for the same reason.

### 3. Ask the decision questions

Some expected results are not technical facts. They are business rules the code may or may not get right. Typical signs:

- A limit where "inclusive or exclusive" is not stated (`>= 200` or `> 200`?).
- Two rules whose order changes the result (discount before or after the free-shipping check?).
- Date math with no obvious answer (Jan 31 + 1 month = Feb 28 or Mar 3?).
- Rounding, empty values, duplicates, negative numbers, case sensitivity.

For each one, do not guess and do not copy the current code behavior as "expected". Ask:

> **Decision N: <short title>**
> Today the code does X. Example: <concrete input> gives <result>.
> - Option A: <rule> → <what changes for the user or the business>
> - Option B: <rule> → <what changes>
> Which is the intended rule?

Rules:
- Ask at most 3, the highest-impact first.
- Use real numbers from the code, so the consequence is visible.
- If no rule is ambiguous, say "No decisions needed" and skip this step.

### 4. Wait

Stop. Ask the user to approve the table and answer the decisions. They may remove, add or change cases.

If the user says "direct", "go" or similar, skip this stop and the decision questions. Record each ambiguity as a note in the final report instead.

### 5. Write

- **Arrange / Act / Assert**, separated by a blank line. One behavior per test.
- **Name the behavior**, not the method: `rejects_unknown_coupon`, `charges_shipping_below_200`.
- **Test through the public API.** Never assert private fields or internal calls when an output or state can be checked.
- **Test doubles only at the boundaries** the code does not own (email, payment, HTTP, clock). Prefer a real object, then a fake, then a stub. Use a mock only when the call itself is the expected behavior (for example, "an email is sent").
- **Deterministic**: inject time and randomness, never `sleep`, never depend on test order or the current date.
- **Readable over DRY**: a reader must understand each test without jumping around. Small helpers are fine, shared hidden state is not.
- Exact expected values (`== 119.90`), not vague checks (`> 0`, `is not None`).

### 6. Run

Run the tests and show the result. If a test fails:
- Test is wrong: fix the test.
- Code is wrong (it breaks a rule the user approved): keep the test, mark it as a known bug (`skip`/`xfail`/`todo` with the reason) and report it. Do not fix production code.

### 7. Self-review

For each test, ask: "Would this test fail if the code had a bug here?" Imagine small mutations: `<` to `<=`, `+` to `-`, removing a condition, returning early, an off-by-one. If no test fails for a likely mutation, add or tighten a test.

## Report

End with:
1. Tests created (file and count) and the run result.
2. Bugs found, with the input that shows each one.
3. Decisions taken and who took them (the user, or "noted, not decided" in direct mode).

## Anti-patterns to avoid

- Asserting what the code does instead of what it should do.
- One test checking many unrelated behaviors.
- Mocking the class under test, or mocking everything.
- Tests that pass with the code deleted (no real assertion).
- Copying the production logic into the test to compute the expected value.
- Snapshot or "golden" output used to avoid thinking about the expected value.
