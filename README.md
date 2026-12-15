# HeySimp Cooking Module (`heysimp-cooking`)

A standalone **HeySimp** activity module for watching a baking/cooking tutorial together (`heysimp.official.cooking`).

This repository is also the minimal reference example of a pure declarative `.heymod` module (zero custom code — just `module.json`, replay verification, and automated GitHub Releases).

## Install in HeySimp

1. Open **HeySimp → Modules → Install from GitHub** and enter `anthonyvicenti/heysimp-cooking`, **or**
2. Download `cooking.heymod` from [Releases](https://github.com/anthonyvicenti/heysimp-cooking/releases) and choose **Modules → Import**.

## Local Development

```bash
npm test       # Validate module.json, run scripted replays, and verify canonical packing
npm run pack   # Build dist/cooking.heymod
```

Built against the open [HeySimp Module SDK](https://github.com/anthonyvicenti/heysimp-module-sdk).
