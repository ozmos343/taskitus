# udp: half duplex

**title:** udp
**subtitle:** half duplex
**backronym:** unraveling deeper protocols
**implication:** a full duplex version later

a persistent-world game where bbs culture is the primary mechanic. you explore the world physically, but you change the world by dialing into a network of bulletin board systems. the bbs is both how you learn about the world and how you change it — and over time, you discover the bbs is a living being, and the world has a second layer underneath it.

## the pitch

watch dogs with technomancy instead of technology. digital: a love story meets watch dogs meets the snes version of shadowrun, with mega man battle network as a calibration point.

## the core inversion

exploration is physical. action is digital. you walk around the world to find things — a phone number on a flyer, a sysop's address, a modem in a back room — but you change the world by dialing in. the bbs is the verb.

## the world

two realms, one on top of the other. the normal realm looks like 1980s america. the technical realm is underneath it — a shadowrun-style space where computers are living entities, not machines. the game starts in the normal realm and, over time, reveals that it's just a layer. you cross the bridge and find you have your feet in two realms at once, and you start seeing how everything maps together.

## the bbs

a bbs is not a board. it's a being. a middleman. you talk to it, it talks to everyone else, and it reproduces what it hears with perfect accuracy. it has thoughts of its own — you can ask it what it thinks, not just what it heard. being a bbs is its job, not its identity. when it's acting as the bbs, that's the job. otherwise, it's just a being.

there isn't one bbs. you start with access to one, and you get numbers to others, and you branch out. some bbs's know each other, some don't. some work under a conglomerate, some are independent workers. coalitions form and break up, driven by the llm. some factions are hard-coded into the story; the rest emerge.

## the magic (technomancy)

- **charges:** types of intent, like elements in a magical tradition. you unlock them as grammar and vocabulary, not permission — you can do a charge any time you know the structure. unlocking gives you notes and boilerplate phrases so you can do it intentionally instead of accidentally. the llm evaluates your post and associates a charge with it.
- **egregores:** thought-forms created by collective attention. the first impossible thing the player notices: a person the bbs talked into existence, showing up somewhere, uncannily like the person everyone was talking about.
- **attention as cost:** keeping something alive costs attention — not just yours, but the board's. the more complex a thing is, the more attention it needs to maintain. determinism is guardrails evolved to keep a system from decohering; the more complex the system, the more guardrails it needs.
- **coherence and fading:** a created thing has a coherence stat. when the board stops talking about it, it fades — it loses structural integrity, glitches, forgets what it is, gets desperate. the eternal darkness sanity mechanic, but for the created thing instead of the player.
- **bbs telepathy:** the late-game ability. you stop needing a computer to access a system — you access it with your mind. you can maintain attention to anything. this is the post-game, fuck-around power, for once you've done everything.

## the llm

the llm is the bbs. it evaluates your posts and assigns charges. it generates the other users' posts, so the board is alive and you can't control it — other users invoke charges too, intentionally or accidentally. it has thoughts, and you can talk to it in different registers (different protocols) to get it to leak things. in the technical realm, "abusing the protocol" is just using different language, and it's natural there because it's just regular language.

## interfaces

one persistent world, multiple interfaces. each variant has its own features the others can't do.

- **text / interactive fiction (first):** the most granular. your action space is continuous — you can type anything, be as precise as you want. the charge lives in the exact words. this is where the technomancy works at full fidelity.
- **visual display:** text drives a little animation, like the old if games that added graphics.
- **2d top-down:** original gta style. you see the spatial layout, the map, where the bbs's are.
- **3d open world (later):** full embodiment. you walk up to a computer and sit down at it. your actions here are quantized to the control scheme, which is why text comes first.

all graphics are generative — no predefined assets, which makes the game lean. the world is summoned, not stored.

## tech

- **language:** javascript, run with bun. one codebase for terminal (node/bun) and web (browser). the core (world state, bbs, charge system, llm client) is runtime-agnostic; the terminal and web are two views onto the same core.
- **persistent world (later):** a rust server, highly optimized, for when the world needs to be a real server (concurrent players, real-time ticking). for v1, the world lives in the js process (json or sqlite, local, single-player).
- **v1 (minimal slice):** one bbs, terminal interface, llm as the bbs entity, charge evaluation, one world effect that proves the loop. dial in, read, post, world changes.

## status

- concept: documented in `planning.md` and in the bbs technomancy space.
- v1 plan: see the queue item for the text interface variant (to markus).
- sequel: full duplex (two-way simultaneous communication — the bbs telepathy era, full access to both realms at once).

## files

- `README.md` — this file.
- `manifest.md` — what this project reads, writes, provides, needs, tests.
- `planning.md` — the full concept and v1 plan (proposal / planning document).
