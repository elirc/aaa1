# Sealed reasoning guide

Attempt both labs and write the investigation hypotheses before reading. These answers concern only this expansion, not the existing Opus incidents.

## CSV representation

The encoder converts the supplied string according to one stated mode: optionally prefix an apostrophe for a leading formula-like marker after whitespace, double every quote, and wrap the whole cell in quotes. Commas and newlines then remain inside the cell representation. It does not parse a file, preserve column types, or guarantee how every spreadsheet application renders the prefix.

The policy deliberately transforms negative-looking text too. A numeric column or machine export may need a different contract. The correct review is to expose that choice, not to pretend a single regex understands the user's intended data type.

## Progress planning

Sort the validated unique positive row numbers. Select up to limit PENDING rows. Count terminal success/failure separately. Advance checkpoint from zero only while the next consecutive row exists and is terminal. Thus success at row3 cannot skip pending row2, and a missing row number is not treated as completed work.

Completed means every supplied row is terminal under the teaching contract. Empty input is defined completed with checkpoint zero; confirm whether the real API permits empty jobs before transferring that choice. A real job can have additional states and consistency requirements.

## Storage is a separate proof

Planning the next rows does not prevent two workers from selecting the same row, nor make a lead write atomic with recording success. The actual worker needs claiming, transaction, or idempotency guarantees appropriate to its design. Tests of this pure planner must not be used as evidence those guarantees exist.

## Compare mechanisms, not spelling

For each difference from the reference, classify it as another valid implementation, a violated contract, or an assumption absent from the exercise. Show a concrete input for the second category. If you cannot produce one, do not call a stylistic preference a correctness defect.

Return to the application source before adopting a model. The reference deliberately omits infrastructure guarantees that would require browser, database, or provider evidence. It is an executable explanation, not a production patch.
