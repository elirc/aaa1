# Runnable worked notebook: Keep stable source rows while detecting duplicate preview identities

This notebook adds three solved examples around the existing `dedupeLeads` teaching reference. It preserves the earlier unfinished starter. Reading or running these solved examples is study, not an independent completion of that exercise.

## Contract and owner

Rows are validated unique {row,email} records with positive integer row numbers and string email values. Process input order, not numeric row order. Identity is email.trim().toLowerCase() under this synthetic policy. Keep the first nonempty identity; later duplicates enter duplicates as {row,duplicateOf} referencing the first row. Every blank normalized email is independently kept. Return {accepted,duplicates}; accepted contains original record references in input order. Never mutate. This helper does not merge people, validate email delivery, or deduplicate database writes.

The [original coding exercise](../interview-03/coding/README.md) contains the complete practice workflow. The [reference source](../interview-03/_interviewer/reference.mjs) is deliberately separate from the starter. The new runner imports that reference and checks the literal expected values printed below; it does not call the live application.

## A slow walk through the main example

Row1 normalizes to ada@example.com and becomes its first occurrence. Row4 has the same normalized identity and points back to row1 in duplicates. Rows8 and9 are blank after normalization, so each remains independently accepted. Row7 has a different identity and is accepted after them. Output follows input order rather than numeric row order.

**The distinction to retain:** Normalization affects the lookup identity but does not rewrite the original accepted row or collapse every blank contact into one person.

Before looking at code, draw the state after each meaningful step. If the operation maintains an index or a set, write what enters it and what its key means. If it makes a transition decision, write the branch order and the first branch that accepts or rejects the input. These two ways of tracing make hidden assumptions more visible than jumping straight from input to final output.

Do not change the expected result merely to match an implementation. When there is a disagreement, return to the written contract. Decide whether the input violates a stated precondition, the expectation misreads a policy, or the implementation fails the rule. Each possibility leads to different corrective work.

## Example 1: Duplicate email and independent blanks

Arguments, in parameter order:

```json
[
  [
    {
      "row": 1,
      "email": " Ada@Example.com "
    },
    {
      "row": 4,
      "email": "ada@example.com"
    },
    {
      "row": 8,
      "email": ""
    },
    {
      "row": 9,
      "email": " "
    },
    {
      "row": 7,
      "email": "b@example.com"
    }
  ]
]
```

Expected returned value:

```json
{
  "accepted": [
    {
      "row": 1,
      "email": " Ada@Example.com "
    },
    {
      "row": 8,
      "email": ""
    },
    {
      "row": 9,
      "email": " "
    },
    {
      "row": 7,
      "email": "b@example.com"
    }
  ],
  "duplicates": [
    {
      "row": 4,
      "duplicateOf": 1
    }
  ]
}
```

Read the arguments before the result. Identify the entity identity, meaningful order, and boundary values. Then compare every result field, including preserved values and empty collections. A partial assertion can miss the exact distinction the example was chosen to expose.


## Example 2: First input occurrence wins

Arguments, in parameter order:

```json
[
  [
    {
      "row": 9,
      "email": "a@x"
    },
    {
      "row": 1,
      "email": "a@x"
    }
  ]
]
```

Expected returned value:

```json
{
  "accepted": [
    {
      "row": 9,
      "email": "a@x"
    }
  ],
  "duplicates": [
    {
      "row": 1,
      "duplicateOf": 9
    }
  ]
}
```

Read the arguments before the result. Identify the entity identity, meaningful order, and boundary values. Then compare every result field, including preserved values and empty collections. A partial assertion can miss the exact distinction the example was chosen to expose.


## Example 3: Empty preview

Arguments, in parameter order:

```json
[
  []
]
```

Expected returned value:

```json
{
  "accepted": [],
  "duplicates": []
}
```

Read the arguments before the result. Identify the entity identity, meaningful order, and boundary values. Then compare every result field, including preserved values and empty collections. A partial assertion can miss the exact distinction the example was chosen to expose.

## Run the worked examples

From this guided block's `examples` directory:

```powershell
node --test check.mjs
```

Three named checks compare complete returned values and confirm that the supplied argument values remain unchanged. The runner freezes input structures recursively, so accidental mutation is also exposed in these fixtures. It uses Node's built-in test and assertion modules and needs no install, server, database, account, or network call.

The reference function is imported from the preceding interview block. If you move this folder independently, preserve that relative relationship or update the import deliberately. The source link and import target are included in the local navigation checks. This runner does not alter or mark your earlier starter as solved.

## Read the implementation after the trace

Track the first row for each nonempty normalized identity. Blank identities intentionally bypass the map so unrelated unknown contacts are not merged. Expected time is O(n) plus email string processing, and space is O(n) including output. The first-input rule differs from lowest row number; a reordered batch can change the winner, which is why a production contract must specify ordering and identity before relying on this preview.

Now connect the explanation to actual lines in the reference. Mark input validation or assumed preconditions, identity construction, the main decision, output construction, and preservation of caller-owned state. Not every helper has every category. If a category is absent because the contract delegates it to the caller, write that rather than imagining hidden validation.

Compare the first example with each variation. Identify the changed dimension before looking at the new result. The empty or boundary case is not an afterthought: it reveals what the function means when ordinary work is absent or when a threshold is exactly reached. A deterministic tie or scope check can be decisive even when most fields look identical.

## From solved reading to independent practice

Close the reference and reconstruct the main decision in a separate practice file. Keep your first attempt, including its mistakes. Add a fourth fixture that rejects a plausible wrong implementation. Write the expected result before execution and explain why it follows from the contract.

If your code differs from the reference, compare behavior rather than spelling. Another loop, data structure, or decomposition can be valid. State its time and space costs and its effect on clarity. Do not add a framework or dependency merely to make the exercise look more advanced.

## Connect the model back to aaa1 CRM

The project boundary to inspect is CSV representation, import worker, and persisted row result. The model can explain a policy while omitting authorization, persistence, browser interaction, or concurrent execution. Locate the real caller and name the missing guarantee before proposing an application change.

An accurate learning journal can say that the three solved examples ran and matched their expected values. It cannot turn that result into a claim that the application was built, deployed, browser-tested, or verified against an external provider. Record your own source trace and integration evidence separately when you perform them.

## Explain it without the code

Use this speaking sequence: the user wants __; the input identifies __; the function preserves __; the surprising branch is __; the result is __; the real application still needs __. Then have a listener change one input. If you can predict the changed result and identify the decisive step, you have evidence of understanding beyond recognizing the reference.
