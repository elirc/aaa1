# Sealed capstone and review notes

Reject a progress patch that equates max successful row with a safe contiguous checkpoint or reports all attempted rows as saved. Require mixed outcomes and a gap fixture. Ask where processing state is persisted relative to the lead write.

For CSV, inspect exact output for commas, quotes, newlines, and formula-like text. Require a named consumer/mode and compatibility decision for apostrophe prefixes. Do not treat a visual screenshot of one spreadsheet as a universal guarantee. The learner should be able to explain why escaping, validation, and durable processing are three separate boundaries.

## Assess a learner's explanation

Ask for the actual input and observable result, then change one assumption. A strong explanation adapts the test or identifies a missing product decision. A weak explanation repeats the reference implementation without explaining why its boundary belongs there.

Do not award runtime evidence for a written plan. Keep “source supports this,” “model reproduced this,” and “application reproduced this” as separate statements. If an existing implementation already handles a scenario, the useful contribution may be a test and a clearer contract rather than another fix.
