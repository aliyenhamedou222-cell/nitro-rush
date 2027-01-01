# Nitro Rush 🏎️

A 3D browser racing game set around Dubai, in Arabic with English
available. Five campaign stages, adaptive AI rivals, items and traps,
curved roads, and a cinematic side-flip when the car jumps a split in
the road. Solo play works offline after the first load.

Play: https://nitro-rush.zoun.workers.dev

## Playing with friends

Create a room and share its 10-character code. The host approves every
guest, and the race runs through this project's own Cloudflare Worker
relay, so players never see each other's network addresses. Two devices
in the same place can also pair directly by QR code — that connection
is direct, so only pair with people you trust.

## Run it yourself

Open `index.html` in a browser, or serve this folder with any static
host. For the full version (friends relay and anonymous counters) on
Cloudflare Workers' free tier:

1. `node scripts/build-game-data.mjs`
2. `npx wrangler deploy`

Counters are anonymous: no names, no raw IP addresses stored.

## About

I designed, directed and tested Nitro Rush, and built it with AI help,
and developed and audited it with Claude and Muse.
MIT licensed (see `LICENSE`); bundled libraries and fonts keep their
own licenses (see `THIRD-PARTY-LICENSES.md`).
