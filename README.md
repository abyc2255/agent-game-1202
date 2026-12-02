# The agent builds a game from one prompt — Star Catcher

My AI agent built a whole browser game from one prompt — move the basket,
catch the falling stars, dodge the rocks — and I watched it happen. This
repository hands in the X post carrying the video.

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/abyc2255/agent-game-1202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/abyc2255/agent-game-1202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Bounty: [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) ($100, top 50 share the rewards).

## The game

**Star Catcher** (`game/index.html`, one self-contained file, no network, no
dependencies): a basket slides along the bottom — arrow keys, mouse or touch.
Catch falling stars (+10, golden stars +30, combo ×2 from 5 in a row), dodge
the falling rocks (each one costs a life), 3 lives, speed ramps up. `?auto=1`
runs an autopilot that plays it by itself — that is how the video's gameplay
footage was recorded, in headless Chromium, for real.

## The video

13 seconds, 1920×1080: the prompt, the agent writing the game in a terminal,
the finished game actually running, and make.fun's referral end card with my
referral code `ee5a4hh1` over the last 2.5 seconds.

## The post

`POST.json` holds the post's address:

    {"url": "https://x.com/qiaoru1218/status/2128051610429591817"}

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.
