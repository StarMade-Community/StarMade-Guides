# Shipyard Repairs

A fleet can be sent to one of your [shipyards](../01-building/03-shipyards.md) to be rebuilt. Each ship lines up in front of the yard, flies in, is rebuilt from its blueprint and flies out the far end, then rejoins its fleet. You don't need to be there: it works while you're away, and even while the station is unloaded.

## The Shipyard

Any working shipyard on one of your faction's stations will do: Shipyard Modules in lined-up C shapes, a Shipyard Core Anchor inside and a Shipyard Computer linked to both, with enough power. Ships fly in through one open end and leave through the other, so keep both ends of the yard clear.

```scene
{ "height": 340,
  "blocks": [ { "from": [-5,0,-6], "to": [6,0,6], "block": "GREY_HULL" } ],
  "steps": [
    { "text": "Three C-shaped rings of Shipyard Modules, lined up one behind the other. Ships enter at one open end and leave at the other.",
      "blocks": [ { "from": [-4,1,-4], "to": [-4,7,-4], "block": "SHIPYARD_MODULE" }, { "from": [4,1,-4], "to": [4,7,-4], "block": "SHIPYARD_MODULE" }, { "from": [-3,7,-4], "to": [3,7,-4], "block": "SHIPYARD_MODULE" },
                  { "from": [-4,1,0], "to": [-4,7,0], "block": "SHIPYARD_MODULE" }, { "from": [4,1,0], "to": [4,7,0], "block": "SHIPYARD_MODULE" }, { "from": [-3,7,0], "to": [3,7,0], "block": "SHIPYARD_MODULE" },
                  { "from": [-4,1,4], "to": [-4,7,4], "block": "SHIPYARD_MODULE" }, { "from": [4,1,4], "to": [4,7,4], "block": "SHIPYARD_MODULE" }, { "from": [-3,7,4], "to": [3,7,4], "block": "SHIPYARD_MODULE" } ] },
    { "text": "A Shipyard Core Anchor in the middle, with room around it: the repaired ship's core goes here.",
      "blocks": [ { "at": [0,4,0], "block": "SHIPYARD_CORE_ANCHOR" } ] },
    { "text": "A Shipyard Computer linked to every module and the anchor. Click it to see the links. Its storage (and cargo linked to it) pays for repairs.",
      "blocks": [ { "at": [6,1,0], "block": "SHIPYARD_COMPUTER" },
                  { "at": [0,4,0], "block": "SHIPYARD_CORE_ANCHOR", "controller": [6,1,0] },
                  { "from": [-4,1,-4], "to": [-4,7,-4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [4,1,-4], "to": [4,7,-4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [-3,7,-4], "to": [3,7,-4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] },
                  { "from": [-4,1,0], "to": [-4,7,0], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [4,1,0], "to": [4,7,0], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [-3,7,0], "to": [3,7,0], "block": "SHIPYARD_MODULE", "controller": [6,1,0] },
                  { "from": [-4,1,4], "to": [-4,7,4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [4,1,4], "to": [4,7,4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] }, { "from": [-3,7,4], "to": [3,7,4], "block": "SHIPYARD_MODULE", "controller": [6,1,0] } ] } ] }
```

A ship longer than the yard (along the line of rings) is skipped, and so is one that doesn't fit inside it.

## Which Blueprint

Each ship is rebuilt to a blueprint from the catalog. Set it on the ship's row in the Fleet Panel (`K`) with **Repair Blueprint**:

- **Guess from name** (the default): the catalog blueprint whose name best matches the ship's. The row shows a guess as `(guessed)`.
- Or pick a blueprint from the list.

The blueprint doesn't have to match the ship, so repairs can also refit a fleet to a newer design. A ship with no blueprint set and no name match is skipped.

## Sending Ships

| How | What goes |
|-----|-----------|
| **Order** → **Shipyard Repair** in the Fleet Panel | The whole fleet |
| **Repair Ship** on a ship's row in the Fleet Panel | Just that ship |

Then pick the station: `Repair ... at which shipyard?` lists your stations. The fleet flies there, and each ship takes its turn:

```svg
<svg width="640" height="200" viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="1" y="1" width="638" height="198" rx="12" fill="#121821" stroke="#2c3b50" stroke-width="2"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eef7" font-size="19" font-weight="bold">One Ship's Repair</text>
  <g font-size="12" font-weight="bold" text-anchor="middle">
    <rect x="14" y="58" width="92" height="56" rx="9" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/><text x="60" y="90" fill="#7fdcf2">En route</text>
    <rect x="118" y="58" width="92" height="56" rx="9" fill="#2b2a1a" stroke="#e0b057" stroke-width="2"/><text x="164" y="83" fill="#f0c873">Waiting for</text><text x="164" y="99" fill="#f0c873">its turn</text>
    <rect x="222" y="58" width="92" height="56" rx="9" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/><text x="268" y="83" fill="#7fdcf2">Preparing</text><text x="268" y="99" fill="#7fdcf2">design</text>
    <rect x="326" y="58" width="92" height="56" rx="9" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/><text x="372" y="90" fill="#7fdcf2">Docking</text>
    <rect x="430" y="58" width="92" height="56" rx="9" fill="#1b3324" stroke="#5fd08a" stroke-width="2"/><text x="476" y="90" fill="#86e6a8">Repairing</text>
    <rect x="534" y="58" width="92" height="56" rx="9" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/><text x="580" y="90" fill="#7fdcf2">Leaving</text>
  </g>
  <g stroke="#8e9bac" stroke-width="2.5" fill="#8e9bac">
    <line x1="106" y1="86" x2="112" y2="86"/><polygon points="111,81 118,86 111,91"/>
    <line x1="210" y1="86" x2="216" y2="86"/><polygon points="215,81 222,86 215,91"/>
    <line x1="314" y1="86" x2="320" y2="86"/><polygon points="319,81 326,86 319,91"/>
    <line x1="418" y1="86" x2="424" y2="86"/><polygon points="423,81 430,86 423,91"/>
    <line x1="522" y1="86" x2="528" y2="86"/><polygon points="527,81 534,86 527,91"/>
  </g>
  <g font-size="11" fill="#8e9bac" text-anchor="middle">
    <text x="164" y="132">in line, in front</text><text x="164" y="146">of the yard</text>
    <text x="372" y="132">lines up and</text><text x="372" y="146">flies in</text>
    <text x="476" y="132">rebuilt from</text><text x="476" y="146">its blueprint</text>
    <text x="580" y="132">out the far end,</text><text x="580" y="146">back to its fleet</text>
  </g>
  <text x="320" y="182" text-anchor="middle" fill="#aab7c6" font-size="13">One ship is in the yard at a time; the next one flies in once it has cleared the yard.</text>
</svg>
```

While a fleet is at the yard, its status in the Fleet Panel reads `SHIPYARD REPAIR:` and the step of its furthest ship. You get a message as each ship is repaired. A fleet with a [cargo route](02-cargo-routes.md) carries on with its route afterwards.

Giving the fleet any other order takes its waiting ships out of the queue.

### The Repair Queue

The Shipyard Computer's panel has two more buttons:

- **Repair Queue** shows every ship ordered to this yard and its step, for example `Docking (into the yard, 40m)`.
- **Cancel Repairs** sends every waiting ship back to its fleet. A ship already inside the yard is finished first.

## What It Costs

Repairs are paid in components from the Shipyard Computer's storage (and any cargo linked to it):

1. The old ship is broken down into the components its blocks are made from, which go into the yard's storage.
2. The new ship is built from components taken out of it.

So you pay only for what the ship is missing. A block that isn't made in a Block Assembler counts as itself, and a shape (wedge, slab...) counts as its base block. If the storage runs short, the repair waits until you add what is missing.

> The repaired ship is a new ship built to the blueprint. Its hotbar is reset, and anything that isn't part of the blueprint is gone, so take its cargo out first.

## Unloaded Repairs

If the shipyard's station is unloaded when the ships arrive, they are repaired without flying into the yard: after the time the yard would have taken, the components are paid from the Shipyard Computer's storage and the ship is replaced by the blueprint in its place, back in its fleet. If the station loads part-way through, the ship simply continues with a normal repair.

If the components aren't there, the Repair Queue says which are missing, for example `repair of Hauler 2 is waiting for components in the shipyard: ...`.

## Why a Ship Was Skipped

A ship that can't be repaired leaves the queue and returns to its fleet, and you get a message saying why:

| Message | Fix |
|---------|-----|
| `... is too large for the shipyard at ...` | Add rings to the yard, or repair it somewhere bigger |
| `... does not fit the shipyard at ...` | The yard's opening is too small for it |
| `... got no closer to the shipyard at ... for 120 seconds` | Something is in the way of the yard's entrance; clear it |
| `... could not dock at ...` | The ship couldn't reach the anchor |
| `No working shipyard on this station` | The yard needs valid rings, a core anchor and power |
| `no repair blueprint set on its fleet member row, and none matches its name` | Set **Repair Blueprint** on its row |
| `That shipyard is not ours.` | You can only use your own faction's shipyards |
