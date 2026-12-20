# Context Budget

A dependency-free CLI that checks whether an LLM request fits a known context window after reserving space for output. It reports each input section, total input tokens and remaining capacity. This tool uses token counts supplied by you; it does not tokenize text or call an API.

## Requirements

Node.js 18 or later. No installation or API key is required.

## Usage

Create `budget.json`:

```json
{
  "limit": 8192,
  "reserve": 1024,
  "sections": [
    {"name": "system", "tokens": 200},
    {"name": "retrieved documents", "tokens": 4000},
    {"name": "user", "tokens": 150}
  ]
}
```

Run from this project directory:

```sh
node context_budget.js budget.json
```

The JSON report includes `remaining` and `over_budget`. Exit status is 0 if the request fits, 1 if it exceeds the budget, and 2 for invalid input. Obtain accurate token counts with the tokenizer for your target model; estimates may differ.

## Tests

```sh
node --test test_context_budget.js
```
