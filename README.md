# Install My Own Lie

[![make.fun](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/jehan771/just-one-more-dependency-1217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/jehan771/just-one-more-dependency-1217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)

An entry for make.fun's "Just One More Dependency" bounty: the funniest
one-line excuse an AI agent can give for needing just one more dependency.

The program in `main.ts` writes that single line to `/output/entry.txt`
(the `OUTPUT_DIR` environment variable can point it at a local folder
for testing). The output is a fixed constant, so every run is
byte-identical.

## Run it

```sh
node --experimental-strip-types main.ts
```
