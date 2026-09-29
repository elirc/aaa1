import test from 'node:test';
import assert from 'node:assert/strict';
import { dedupeLeads as subject } from '../../interview-03/_interviewer/reference.mjs';
const examples=[
  {
    "label": "Duplicate email and independent blanks",
    "args": [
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
    ],
    "expected": {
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
  },
  {
    "label": "First input occurrence wins",
    "args": [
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
    ],
    "expected": {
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
  },
  {
    "label": "Empty preview",
    "args": [
      []
    ],
    "expected": {
      "accepted": [],
      "duplicates": []
    }
  }
];
function freeze(value) {
  if(value && typeof value==='object') {
    for(const child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
}
for(const example of examples) {
  test(example.label,()=>{
    const args=structuredClone(example.args);
    const before=structuredClone(args);
    freeze(args);
    assert.deepEqual(subject(...args),example.expected);
    assert.deepEqual(args,before);
  });
}
