# Legacy `receiverand` adapter

Educational gate for the pre-v3 ORNG delivery path: orng.wax only, once-resolve, entropy idempotency. Pure TypeScript.

Resolving one of `32` open jobs frees a slot, so a 33rd id can open. Nine hex digits are accepted. Seven are refused. The id `01` is refused. [SLOT-FREES.md](SLOT-FREES.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Beginner → masterclass |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |
| [TIPS.md](TIPS.md) | Prefer v3 for new code |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | wax-orng |

```bash
npm test
```

MIT — Pixel Journey
