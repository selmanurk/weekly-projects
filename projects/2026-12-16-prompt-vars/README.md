# Prompt Vars

A dependency-free CLI that checks whether all variables in an LLM prompt template are supplied. It reports missing and unused keys without sending prompt data anywhere.

## Requirements

Node.js 18 or later. No installation or API key is required.

## Usage

Create a UTF-8 template containing placeholders such as `{{name}}` and `{{task}}`, then a JSON object with corresponding keys. For example:

```json
{"name":"Ada","task":"review this pull request"}
```

Run from this directory:

```sh
node prompt_vars.js template.txt variables.json
```

The JSON report lists used, missing and unused keys. Exit code 0 means all placeholders are supplied; 1 means keys are missing; 2 indicates invalid input. Unused keys are informational. Placeholders must match `{{identifier}}`, where identifiers start with an ASCII letter or underscore and contain only letters, numbers and underscores.

## Verification

```sh
node --test test_prompt_vars.js
```
