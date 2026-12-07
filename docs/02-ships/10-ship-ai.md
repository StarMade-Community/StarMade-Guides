# Ship & Turret AI

A ship, station turret or docked entity with a **BOBBY AI Module** can fly and fight on its own. Only one AI Module is allowed per ship.

## Setting Up AI

1. Place a **BOBBY AI Module** on the ship.
2. Press `R` on it to open the AI panel. You can also press `;` (or the **AI** button on the top bar) while you are in the ship.
3. Pick a **Type** and tick **Active**.

> Entering a ship's core or a cockpit turns its AI off. Turn it back on when you leave.

The AI also switches off if the ship's core overheats. A logic signal into the AI Module turns the AI on or off.

## Types

| Type | What it does |
|------|--------------|
| **Ship** | Hunts enemies within 3 sectors, flies to them and fights |
| **Turret** | Stays docked, turns to face targets in weapon range and fires |
| **Fleet** | Waits for orders from its fleet. See [Fleets](../05-ai-and-fleets/01-fleets.md) |

The game picks some of these for you:

- An entity docked on the last axis of a turret becomes a **Turret**. See [Docking & Turrets](../01-building/02-docking-and-turrets.md#turrets).
- A ship that joins a fleet becomes **Fleet** and turns on; when it leaves the fleet it goes back to **Ship**.

## Who the AI Attacks

The AI attacks whoever its faction is at war with. Pirates are enemies of everyone.

- A ship **without a faction** only fights Pirates (and other factions that attack neutrals).
- Docked turrets without their own faction use the host's faction.
- The AI never targets shops, cloaked ships, or anything in a protected sector.
- When a Ship AI is hit by an enemy, it turns on the attacker (at most once every 25 seconds).

## The AI Panel

The panel has three tabs. Settings marked *Ship* only matter for Ship and Fleet AI, not turrets.

### General

| Setting | What it does |
|---------|--------------|
| **Active** | Turns the AI on or off |
| **Type** | Ship, Turret or Fleet |
| **Remote Control** | Turrets only: lets the host's pilot aim the turrets (see below) |

### Targeting

| Setting | What it does |
|---------|--------------|
| **Aim-at priority** | What turrets shoot at, in order (see [Aim At](#aim-at)) |
| **Priority** | How to choose between targets: Random, Closest, Furthest, Weakest, Strongest, Lightest, Heaviest, Lowest shields, Highest shields. For turrets, Random means [shared targeting](#how-turrets-pick-targets) |
| **Keep target until lost** | Stay on one target instead of picking again |
| **Fire weapons at selected friendlies** | Off: weapons hold fire on a friendly Selected Target (repair beams still fire) |

### Combat

| Setting | Options | What it does |
|---------|---------|--------------|
| **Minimum range** | Auto, or a distance | *Ship:* the distance to keep from its target. Auto lets the AI choose (see Engagement range) |
| **Maximum range** | Auto, or a distance | *Ship:* how far away it fights from. It can't be more than the range of your weapons |
| **Combat movement** | **Auto**, Orbit, Hold, Line, Broadside | *Ship:* Auto picks its movement from the situation (dodges, out-turns, weaves); Orbit circles the target; Hold stays put; Line holds a slot in the fleet flagship's battle line; Broadside does that with its best-armed side facing the target |
| **Engagement range** | **Auto**, Kite, Brawl | *Ship, Auto movement:* Auto learns what works against each enemy; Kite stays just outside the enemy's reach; Brawl closes in |
| **Evasion** | **Auto**, Off | *Ship, Auto movement:* Off flies steady instead of dodging and out-turning |
| **Multi-Output Fire Mode** | Volley, Simultaneous | **Volley** makes every cannon and missile fire in volleys; **Simultaneous** leaves each weapon's own setting |
| **Missile Damage Prioritization** | Highest, Lowest, Random | Turrets with **Missiles** in Aim-at: which missiles to shoot down first |
| **Stance** | **Balanced**, Defensive, Aggressive | *Ship:* when it retreats: at 25% reactor HP, 50%, or never. Also when it backs off to recharge shields: below 25%, 40%, or never. Fleet ships use their fleet's stance |
| **Support allies** | **On**, Off | *Ship:* draws fire off and covers struggling allies of its faction, and retreats to repair ships when damaged |
| **Support role** | **Auto**, Repair, Combat | *Ship:* a repair ship stays out of the fight and mends allies. Auto: when it has at least as many repair beam blocks as weapon blocks. Repair still needs a repair beam |

Combat movement, Engagement range and Evasion only change how an **Auto**-moving ship flies; a set Minimum range still wins over Engagement range.

### Aim At

An ordered list of what **turrets** shoot at: **Selected Target**, **Ships**, **Stations**, **Missiles**, **Astronauts** and **Asteroids**. Turn each one on or off and move it up or down; the turret goes for the first kind it finds. New AIs aim at Ships, Stations and Astronauts.

- **Selected Target:** the target the host's pilot has pinned for the AI (`X` while flying), or the host AI's own target.
- **Missiles:** point defence. Turrets shoot down enemy missiles in range.
- **Asteroids:** a turret with salvage beams mines nearby asteroids.

### Focus Fire

Pick which systems the AI shoots at on its target, in priority order: Reactors, Stabilizers, Chambers, Thrusters, Shield Rechargers, Shield Capacitors. With focus fire off, the AI aims at a random system on the target.

## How Ship AI Fights

- It flies to the target and fights at the range its settings call for. Against targets on a planet it makes **strafing runs** instead: dive, fire, pull up and turn back for another pass.
- A ship armed with only warheads rams its target.
- It steers around other ships and gas giants in its way.
- When it loses its target it stays where it is and searches again every few seconds.
- It reacts to hits on its shields, not only on its hull.

### Auto Movement

With **Combat movement** on Auto, a ship picks what to do every moment:

```svg
<svg width="640" height="250" viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="1" y="1" width="638" height="248" rx="12" fill="#121821" stroke="#2c3b50" stroke-width="2"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eef7" font-size="19" font-weight="bold">Dodging Fixed Guns</text>
  <polygon points="90,125 60,105 60,145" fill="#a33"/>
  <text x="70" y="168" text-anchor="middle" fill="#e08a8a" font-size="12">enemy</text>
  <polygon points="96,125 560,60 560,190" fill="#a33" fill-opacity="0.13" stroke="#a33" stroke-opacity="0.5"/>
  <text x="300" y="110" fill="#e08a8a" font-size="12">its gun cone</text>
  <circle cx="440" cy="125" r="9" fill="#7fdcf2"/>
  <path d="M440 125 L470 160 L500 112 L530 150 L585 205" fill="none" stroke="#7fdcf2" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="456" y="230" fill="#7fdcf2" font-size="12">jinks sideways, out of the cone</text>
  <circle cx="230" cy="215" r="7" fill="#86e6a8"/>
  <path d="M230 215 C 180 225, 140 215, 120 195" fill="none" stroke="#86e6a8" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="250" y="219" fill="#86e6a8" font-size="12">out-turns: slides toward its tail</text>
</svg>
```

| Move | When |
|------|------|
| **Jink** | It is in the enemy's gun cone, in reach of its turrets, or was just hit, and the enemy's fire can be dodged (cannons fully, missiles partly, beams not at all). Sharp sideways changes of direction, timed to the enemy's shot flight time |
| **Out-turn** | The enemy relies on fixed guns and turns slower than this ship can circle it: it slides toward the enemy's tail. Stations and planets can't turn at all |
| **Weave** | Otherwise: a steady side-to-side drift across the enemy's line of fire |
| **Hold** | Evasion is Off |

Its range follows **Engagement range**. On Auto it remembers, for each enemy, which distances went well (damage dealt against damage taken) and moves to a better one when the fight goes badly. With nothing learned yet it kites an enemy it outranges and can keep up with.

When shields drop low while under fire (see **Stance**), it backs out of the enemy's reach until they recharge. With **Support allies** on, ships of one faction draw fire off an ally that is struggling and cover allies that retreat, and a damaged ship that retreats heads for the nearest safe repair ship.

### Aiming

AI ships don't hit perfectly:

- Fast crossing targets and the AI's own turning make it miss more. A target that keeps changing direction is the hardest to hit, because the AI can only lead its steady acceleration.
- Holding a steady lock makes it more accurate over about 4 seconds. Switching targets, losing track for a second, or a sudden jink resets that.
- Jamming the AI's target cuts its accuracy to a tenth. Nebulae and low [skill](#ai-difficulty) also hurt it.
- Fixed guns on AI ships can only angle their shots a few degrees off the weapon's axis (`AI_GUN_CORRECTION_DEGREES`, 3° by default), so the AI has to point its nose at the target, and only starts a shot once it does. Turrets aren't limited.

## AI Difficulty

AI ships of NPC factions and pirates are only as good as the server's **World difficulty** (`DIFFICULTY`) and your strength allow. The AI on the players' side always fights at full skill.

Each world difficulty sets a range of skill. Where an enemy ship sits in that range depends on the strength of the player it fights: a ship's power is roughly `√(damage per second × (shield capacity + reactor HP))`, docked turrets included.

| Difficulty | Skill against the weakest players | Skill against the strongest |
|------------|------------------------------------|-----------------------------|
| Very easy | 0% | 40% |
| Easy | 0% | 60% |
| **Normal** | 20% | 100% |
| Hard | 50% | 100% |
| Very hard | 75% | 100% |
| Extreme | 100% | 100% |

- "Weakest" and "strongest" are set by `AI_DIFFICULTY_POWER_LOW` (1,000) and `AI_DIFFICULTY_POWER_HIGH` (1,000,000), on a log scale in between.
- It goes by your **strongest ship recently**, not only the one you're in: that peak halves every 2 hours. A veteran in a small ship still meets capable enemies for a while.
- Skill also scales the attack fleets NPC factions send at you, from 25% of their full size up to all of it.

Skill decides how accurate the AI is (35% accuracy at 0 skill) and which tricks it uses:

| Skill | The AI also... |
|-------|----------------|
| 30% | Jinks, backs off to recharge shields, jumps out while retreating |
| 40% | Learns its range against each enemy, hunts targets that cloak |
| 50% | Out-turns, works with its allies, uses its own stealth, boosts its reactor |
| 60% | Uses thrust blasts |
| 70% | Uses jump inhibitors |
| 80% | Follows enemies that jump away |

`DIFFICULTY` takes effect after a server restart.

## How Turrets Fight

- Turrets only look for targets **within their weapon range**. The range sliders don't affect them.
- Turrets lead moving targets with their own guns' shot speed (except beam-only turrets), and aim with the same tracking as ships.
- After 30 seconds without a target, a turret turns back to its starting rotation.

### How Turrets Pick Targets

Within the first Aim-at entry that has targets:

- **Keep target until lost** on: it stays on its target.
- **Priority: Random** (the default) is shared targeting. Each turret weighs every enemy by how much damage it has done to the ship lately and how big it is, divides that by the number of the ship's other turrets already on it, and prefers targets in front of it. The worst attacker and the biggest ships draw several turrets; a swarm of small ships gets about one turret each.
- **Any other Priority:** the enemy doing the most damage to the ship first, and the chosen priority if nobody is.

Once a second, a turret switches if an attacker in range is clearly (1.5×) more worth shooting than its current target.

**Point defense:** turrets with **Missiles** in Aim-at shoot first at missiles that are coming at this ship (homing on it or flying into it), spread over the turrets so they don't all fire at one. With **Missile Damage Prioritization** on Random, the missile that will hit soonest comes first.

### Remote Control

With **Remote Control** on, the pilot of the host ship can select **Turret Control** on the hotbar. The turrets then aim wherever the pilot looks and fire when they click. With another slot selected, the turrets go back to picking their own targets.

## Weapons the AI Uses

- **Cannons, beams and missiles** linked to the core. It switches between them every half second.
- **Repair beams** on friendly ships that are damaged.
- **Salvage beams** on asteroids.

## Controlling Docked AI from the Host

| Action | How |
|--------|-----|
| Turn turret and docked AI on / off | `,` while flying |
| Reset turrets to their starting rotation | `.` while flying |
| Turrets On / Off, Act. all / Deact. all (non-turrets) | **Docks** section of the structure panel |
| Activate / Deactivate all AI turrets or docked AI | Rail Speed Controller panel |

`,` only affects docked entities that have an AI Module.
