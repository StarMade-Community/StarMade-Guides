# Guilds

Guilds are the galaxy's NPC organizations: merchants, map-makers, salvagers, smugglers, knights and shipyards. Each keeps a **standing** for every player. What you do in space raises or lowers it, and your rank with a guild decides what it offers you: contracts, rewards bought with standing, shop prices, and whether its ships shoot at you.

Standing is personal. It belongs to you, not your faction, so the Guilds tab is there whether or not you're in a faction.

## The Guilds Tab

Press `H` to open the Faction Panel and click **GUILDS**. The left side lists every guild with your standing and rank. Click one to see it on the right:

| Section | What it shows |
|---------|---------------|
| **Overview** | Your standing and rank, how much more you can earn today, what the guild notices and how it rewards you, and any survey logs or cargo you can turn in to it |
| **Contracts** | Jobs on offer to you, and the ones you hold. See [Guild Contracts](01-contracts.md) |
| **Ranks & Rewards** | The rank ladder and what each rank unlocks, plus requisitions you can buy with standing |
| **Ledger** | Your last 100 standing changes with this guild and why they happened |

A card on the HUD tells you when your standing changes, when you rank up or down, and when a guild turns hostile.

## The Guilds

| Guild | Who they are | Gain standing by | Lose standing by |
|-------|--------------|------------------|------------------|
| **Trading Guild** | Run the shops and trade lanes | Trading at their shops (10 per 100,000 credits), hauling their cargo | Attacking, raiding or destroying their stations and ships |
| **Cartographers** | Chart the galaxy | Long-range scanning systems, selling survey logs, survey contracts | Attacking the Trading Guild |
| **Reclaimers** | Salvagers, flying as the **Scavengers** in space | Salvaging derelicts (5 per 100 blocks), turning in salvaged cargo | Attacking or destroying Scavenger ships |
| **Syndicate** | Smugglers and fences, flying as the **Outcasts** in space | Destroying or raiding Trading Guild ships, bringing them other guilds' sealed cargo | Attacking or destroying Syndicate ships |
| **Lantern Order** | Knights who hunt pirates | Destroying pirates (60 each), bounty contracts | Attacking the Trading Guild |
| **Shipwrights** | Ship designers and yards | Design briefs, building ships for work orders, selling designs | Nothing, unless you fail their contracts |

Admins can change these guilds or add new ones (see [Server Settings](#server-settings)).

### Guilds Affect Each Other

Some guilds share news. When your standing with one changes, a set share of that change also applies to its friends and rivals. Each guild's **Overview** lists who it affects:

- The Trading Guild and the Syndicate are rivals: anything that raises one fully lowers the other.
- The Lantern Order hates the Syndicate the same way.
- The Cartographers, Shipwrights and Lantern Order are friendly with the Trading Guild: a quarter (half for the Shipwrights) of what you gain with them also counts with the Trading Guild, and the Trading Guild passes a quarter of yours on to the Cartographers and Lantern Order.
- The Reclaimers and the Syndicate pass a quarter of each other's changes along.

The ledger shows these knock-on changes as "Ripple from ...".

### The Daily Cap

Each guild gives you at most **5,000 standing a day**. Losses aren't capped. Some activities have a smaller cap of their own, so one habit can't fill the whole day. For example, trading is capped at 1,000 a day and pirate kills at 1,200. The Overview shows how much of today's cap you have left.

## Ranks

Every guild has the same seven steps. Only the names differ:

| Standing | Rank | Effect |
|----------|------|--------|
| −10,000 | **Hostile** | No service at all. Some guilds send hunters (see [Hostile Guilds](#hostile-guilds)) |
| −2,500 | **Distrusted** | |
| 0 | **Neutral** | Where everyone starts. The starter contracts are open |
| 5,000 | Rank 1 (Scout, Customer, Squire...) | Better contracts, first requisitions |
| 15,000 | Rank 2 | |
| 35,000 | Rank 3 | Decals |
| 75,000 | Rank 4 (Chartmaster, Magnate...) | Titles |

Standing tops out at 100,000, above the top rank, so you still have standing to spend once you're there.

### Shop Prices

Your rank with the Trading Guild changes prices at its shops:

| Rank | Prices |
|------|--------|
| Hostile | +25% |
| Distrusted | +10% |
| Customer | −3% |
| Associate | −5% |
| Partner | −8% |
| Magnate | −12% |

A markup also lowers what shops pay you for your goods. A discount only lowers what they charge, and never below what they'd pay you for the same item.

## Requisitions

On the **Ranks & Rewards** page you spend standing on rewards. You can only spend standing **above your current rank**, so a purchase never costs you a rank.

| Kind | What you get |
|------|--------------|
| **Package** | A storage crate of resources, sized to the guild: merchants send bulk staples, the Syndicate sends rare capsules, and the Reclaimers and Lantern Order send Metal Mesh for hulls and armor |
| **Star charts** | Every system within a radius of yours revealed on your map (Cartographers) |
| **Decal** | A Paint-tab stencil for your ships, locked for everyone who hasn't bought it |
| **Title** | A colored title shown before your name in chat, on name tags and in the player list. Buy several and pick which one shows |

Some rewards have a cooldown, such as the Syndicate's Black-Market Exotics (48h) and the Lantern Order's Field Repair Stores (24h). Package contents scale with the server's guild reward multiplier.

## Turning In Data and Cargo

Some things you pick up can be sold or handed over from a guild's Overview:

- **Survey logs** (Cartographers): you get one for each star system you chart first. Empty space doesn't count. Each log pays 25,000 credits and 120 standing, up to 20 a day. The rest wait for the next day.
- **Salvaged cargo** (Reclaimers): salvaging derelicts sometimes turns up a sealed container under the Reclaimers' claim, at most 4 a day. Turn it in for a 120,000-credit finder's fee and 350 standing.
- **Sealed cargo** (Syndicate): the Syndicate will break the seal on another guild's crate, such as a haul consignment or a salvaged container, and you keep the goods inside. This gains 400 standing with the Syndicate, and the guild that owned the crate notices: fencing salvaged cargo costs 500 standing with the Reclaimers, and keeping a haul crate means you never deliver it.

## Guilds in Space

Three guilds have ships and stations in space, and how you treat those counts as how you treat the guild:

| Guild | NPC faction |
|-------|-------------|
| Trading Guild | Trading Guild |
| Reclaimers | Scavengers |
| Syndicate | Outcasts |

Firing on, raiding or destroying their ships costs standing with that guild, and pleases its rivals.

The Scavengers and Outcasts also take their diplomacy from your rank with their guild. At **Hostile** they are at war with you. From the first rank up (Scavenger, or Runner for the Syndicate) they keep the peace. While they are at war with you, fighting back costs no standing.

### Making Peace with NPC Factions

If your faction offers peace or an alliance to an NPC faction, it answers within a diplomacy turn. If it refuses, it tells your faction why, for example "You are still shooting at us. Hold your fire first." or "The Reclaimers say you are not to be trusted." NPC factions don't make alliances.

An NPC faction at war with you keeps track of its losses. If you keep destroying its ships faster than it destroys yours, it gets war-weary and may offer you peace on its own. The Scavengers and Outcasts only do that while you're Distrusted or better with their guild, and no faction does it while it has a price on your head.

### Price on Your Head

If you destroy **5 ships of the same NPC faction within 6 hours**, outside a fight they started, that faction puts a price on you:

- It sends a hunter fleet after you.
- Its guild posts a **Wanted** contract with your name on it, for 2 hours, on the board of every player within 3 systems of you. Any other player who overheats a ship with you aboard collects 40,000 credits and 250 standing. See [Wanted](01-contracts.md#wanted).

Fighting off raiders that attacked you doesn't count toward this.

## Hostile Guilds

At **Hostile**, a guild refuses you all service: no new contracts, no requisitions, no survey sales or cargo turn-ins. Contracts you already hold still run their course. Two guilds also send hunters:

| Guild | Hunters |
|-------|---------|
| Trading Guild | 4 pirate ships every 2 hours |
| Syndicate | 3 pirate ships every hour |

You get 30 seconds' warning. Hunters don't come into protected or peaceful sectors, or on servers with enemy spawning off. Instead they wait until you leave.

To climb back up from Hostile, earn standing from that guild's rivals and friends. For example, hunting pirates for the Lantern Order also helps you with the Trading Guild.

## Server Settings

| Setting | Default | Effect |
|---------|---------|--------|
| `NPC_GUILDS_ENABLED` | off | Guilds keep standing and react to players |
| `GUILD_CREDIT_MULTIPLIER` | 1.0 | Scales every credit reward and package size. Raise it on servers with large ships |
| `GUILD_MAX_ACTIVE_CONTRACTS` | 3 | Contracts a player can hold at once |
| `GUILD_SCAN_REPEAT_DAYS` | 3 | Days before scanning the same system counts for standing again |

Guilds are defined in `data/config/guilds/`, one XML file each, with comments explaining every field. To change a guild, or add a new one, put a file with the same id in `customGuildConfig/`. To remove a guild, use one with `enabled="false"`.

Admin commands:

| Command | Effect |
|---------|--------|
| `/guild_list [player]` | Lists the guilds, or a player's standing with each |
| `/guild_standing <player> <guildId> <amount>` | Changes a player's standing. The daily cap doesn't apply, but knock-on changes do |
| `/guild_reload` | Re-reads the guild files and sends them to everyone online |
| `/guild_complete <player> [guildId]` | Completes and pays a player's contracts |
| `/guild_debug <player>` | Lets a player take any contract or requisition regardless of standing, for testing |
