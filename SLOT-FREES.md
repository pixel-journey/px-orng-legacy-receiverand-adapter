# Resolving one job frees a slot

The cap is `32` jobs that are still open. A resolved row does not keep its seat.

| Step | Rows | Still open |
| --- | --- | --- |
| 32 jobs opened | `32` | `32` |
| job `1` resolved | `32` | `31` |
| job `33` opened | `33` | `32` |

Entropy of `abcdef0` is seven digits and is refused. `abcdef012` is nine digits, which is an odd length, and it is accepted. This checker does not require an even number of hex digits. The id `01` is refused because a uint64 string here cannot have a leading zero.

This file does not call `orng.wax`.
