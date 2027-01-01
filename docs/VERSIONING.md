# Versioning

`ifchange` follows [semver](https://semver.org/).

## Stable API surface

A breaking change to any of these is a major version:

- CLI flags and their documented behavior
- Exit codes: `0` ok, `1` lint errors, `2` fatal error
- Start of errors about guards, labels and targets, on stderr:
  - Scan, and lint if a guard is incomplete: `error: <file>:<line>: `
  - Lint, about a target: `error: <file>[#<label>]:<line> -> <target>`
- Summary line format: `found N error(s) (...)`
- Directive syntax: `IfChange`, `ThenChange`, `Label`, `EndLabel`

## Not stable

May change in minor or patch releases:

- Wording of errors after that start, and the order of errors
- Format of all other errors: malformed directives, unreadable files and fatal errors. Use the exit code to detect them
- Debug/verbose output format and content
- Color codes and terminal formatting
- Help text wording
- New lint rules or error types (adding rules is not a breaking change)
