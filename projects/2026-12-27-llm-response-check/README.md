# LLM Response Check

A dependency-free CLI for checking a saved LLM response against simple required and forbidden phrases. Use it as a quick deterministic smoke test for prompts or generated output. Matching is case-insensitive and uses literal substrings, not semantic evaluation.

## Requirements

Node.js 18 or later. No installation, network access, or API key is required.

## Usage

Save the model output in `response.txt` and create `rules.json`:

```json
{
  "required": ["summary", "next steps"],
  "forbidden": ["I cannot comply"]
}
```

Run from this directory:

```sh
node response_check.js response.txt rules.json
```

The JSON result contains `passed`, `missing`, and `forbidden`. Exit code 0 means the rules passed; 1 means a rule failed; 2 indicates invalid input. Both rule arrays are optional and each phrase must be a nonempty string.

## Test

```sh
node --test test_response_check.js
```
