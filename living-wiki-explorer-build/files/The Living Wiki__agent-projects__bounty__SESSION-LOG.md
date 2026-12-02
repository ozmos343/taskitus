# Session Log: bounty

*Note: Initial entries reconstructed retroactively from session history `c8397711` on 2026-11-12.*

## [RECONSTRUCTED] 2026-11-09T22:30:00-06:00 — Bug Bounty Training & Practice Scoping
- **action:** Established deliberate bug bounty practice environment focused on web/API security fundamentals.
- **changed:** `practice_target/` created.
- **why:** User wanted structured, low-overhead security practice tailored to hardware limits.
- **result:** Chose interactive hands-on exploitation walk-throughs over theoretical reading.

## [RECONSTRUCTED] 2026-11-10T04:45:00-06:00 — Path Traversal & Absolute Path Resolution
- **action:** Analyzed Python `os.path.join(DATA_STORE, user_input)` vulnerability.
- **changed:** Exploit test cases in `practice_target/`.
- **why:** Diagnosed how `os.path.join` treats absolute paths (`/arbitrary/path`) by discarding previous components.
- **result:** Successfully demonstrated path traversal and arbitrary file read bypass.

## [RECONSTRUCTED] 2026-11-10T12:45:00-06:00 — Insecure Deserialization & SSRF Defense
- **action:** Analyzed `pickle.load` and unsafe PyYAML loaders (`yaml.load` vs `SafeLoader`), followed by SSRF IP range validation.
- **changed:** Practice targets and notes.
- **why:** Evaluated vulnerability mechanisms and hardening strategies (CIDR range filtering, private IP blocking).
- **result:** Successfully audited SSRF filter bypasses and learned strict network validation patterns.
