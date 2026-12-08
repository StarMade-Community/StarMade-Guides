# Guild Contracts

Guilds pay credits and standing for jobs done in their name. Open the Faction Panel (`H`), go to **GUILDS**, pick a guild and open its **Contracts** page.

## The Board

Each guild keeps a few offers on your board, picked near where you are. New offers come in every few minutes, and each leaves the board after a few hours if nobody takes it. An offer shows:

- **Type** and **Where**: how many systems away it is, or "You are here".
- **Reward**: credits and standing. Credits scale with the server's guild reward multiplier.
- **Time limit**: how long you have once you accept it. Some contracts have no limit.
- **Needs X standing**: better contracts unlock as you rank up.

You can hold **3 contracts at once** (a server setting). Accepted contracts are outlined on the galaxy map in the guild's color, and **Set waypoint** points your navigation at the next objective. The contract's **Objectives** tick off as you go. When everything is done, the contract pays at once or shows **Turn in contract**.

### Abandoning and Failing

**Abandon** a contract, or let its time run out, and you lose a quarter of its standing reward. This only takes standing you've earned with that guild: it never drops you below zero, so new players can always try the starter contracts.

### Danger Pay

Contracts that send you into dangerous space pay more credits (see [Dangerous Space](../03-world/00-navigation.md#dangerous-space)):

| Destination | Extra credits |
|-------------|---------------|
| Unclaimed space | +10% |
| Pirate or lawless space | +50% |
| Raided within the last day | +25% more |

A haul uses the worse of its two shops. An offer that pays extra shows it next to the distance, for example "3 systems away, Dangerous +50%", and its reward lists the danger pay.

## Contract Types

| Type | Guild | What you do |
|------|-------|-------------|
| [Survey](#survey) | Cartographers | Chart a system nobody has charted |
| [Planet survey](#planet-survey) | Cartographers | Explore a planet's surface |
| [Haul](#haul) | Trading Guild | Carry a sealed crate between two shops |
| [Bounty](#bounty) | Lantern Order | Destroy a pirate group |
| [Salvage](#salvage) | Reclaimers | Strip a wreck |
| [Design](#design) | Shipwrights | Design a ship to a brief |
| [Production](#production) | Shipwrights | Build ships for a work order |
| [Wanted](#wanted) | Any guild with ships in space | Bring down a player with a price on their head |

### Survey

Fly to the named system and run a **long-range scan** inside it. No time limit.

### Planet Survey

Land on the named planet and set foot in surface regions your side hasn't explored yet. The contract says how many.

### Haul

A sealed consignment waits at one Trading Guild shop. Fly into that shop's sector and the crate goes into your inventory, so keep a slot free. Then bring it into the destination shop's sector to deliver it. Higher ranks get longer routes and more valuable cargo.

The crate is sealed, and only the receiving shop opens it. The Syndicate will break the seal for you and let you keep the goods, at the price of the delivery and the Trading Guild's goodwill (see [Turning In Data and Cargo](00-guilds.md#turning-in-data-and-cargo)).

### Bounty

Enter the named system and a pirate group comes for you after a short warning. Destroy as many ships as came. Any pirate you destroy there counts, not only the ones from the contract. Higher ranks send bigger, tougher groups further out.

### Salvage

A wrecked ship drifts into a sector of the named system when you arrive. Strip the asked-for number of blocks from it with salvage beams. Blowing it apart wastes it. Blocks salvaged from any derelict in that sector count.

### Design

The Shipwrights post **briefs**: a ship of a given size that meets targets for thrust, shields, damage per second, cargo, salvage power or power use, sometimes with a jump drive. Briefs grow with rank, from a 500 to 1,500 mass Courier up to a 100,000 to 250,000 mass Line Cruiser.

1. Load your design in a [shipyard](../01-building/03-shipyards.md).
2. Open the shipyard's order menu and choose **Submit to Shipwrights** (under **Guilds**).
3. The server grades it and messages you the review.

Only the stats are graded, never how the ship looks. A design passes at **70% quality**. The pay is the reward times the quality, from 70% to 120%, so closer to spec pays more. A design that passes is also listed on the [Design Market](#the-design-market).

### Production

The Shipwrights order ships built from an NPC faction's designs, such as a run of Trading Guild freighters. Accepting gives you a **Work Order** item.

1. Build the ships one of two ways:
   - Put the work order in a shipyard's storage and order **Build Work Order**. The yard builds from its own storage and launches each ship as soon as it has the blocks for it.
   - Or right-click the work order to fill it with one ship's blocks by hand, and spawn the ship from it like a blueprint.
2. With every ship launched, bring them within **2 sectors** of you, empty, nobody aboard and nearly undamaged.
3. **Turn in** the contract. The ships join the Trading Guild and fly off toward one of its shops.
4. You're paid once they've left loaded space. Until then the contract shows "Processing: ships on their way".

Pay is per ship, by the design's mass, enough to cover the blocks with a margin.

### Wanted

When an NPC faction puts a price on a player (see [Price on Your Head](00-guilds.md#price-on-your-head)), its guild posts a Wanted contract for 2 hours on the board of everyone within 3 systems of that player. Overheat a ship with them aboard to collect 40,000 credits and 250 standing. Whoever does it first is paid, and everyone else's copy is withdrawn. If nobody does, the bounty lapses and nobody is penalized.

## The Design Market

A design that passes a brief is listed in the catalog under your name, open to every buyer. You can also list any design yourself, with no brief: load it in a shipyard and choose **List on Design Market** from the order menu.

- Buyers pay the block cost plus a **20% design fee**. The catalog shows prices with the fee included.
- You get 60% of the fee as a royalty, held for you while you're offline, plus Shipwrights standing (1 per 1,000 credits of fee). You buy your own design at block cost.
- Only buyers from outside your faction can rate it.
- Once a design averages **7 out of 10** from at least 5 buyers, the Shipwrights **commission** it, once: 250,000 credits and 500 standing.
- After that, NPC factions buy it about once a day while its rating holds, and may fly armed designs in their raids and escorts. Each time pays you a royalty like any sale.

A listing is dropped if the design is made private, given to someone else by an admin, or saved over. List it again to sell the new version.
