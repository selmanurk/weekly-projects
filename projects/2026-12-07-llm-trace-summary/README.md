# LLM Trace Summary

Summarize AI request logs locally by model, including token usage and failed requests. The tool makes no network calls.

## Requirements

Node.js 18 or later; no packages to install.

## Usage

Save one JSON object per line in `trace.jsonl`:

```json
{"model":"example-model","input_tokens":120,"output_tokens":30,"success":true}
{"model":"example-model","input_tokens":80,"output_tokens":0,"success":false}
```

Run `node trace_summary.js trace.jsonl` from this project folder. JSON output contains total and per-model requests, input tokens, output tokens, and failures. Invalid records produce an error and a nonzero exit code.

## Test

Run `node --test test_trace_summary.js`.
