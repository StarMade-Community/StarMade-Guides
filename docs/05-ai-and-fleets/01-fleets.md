# Fleets

A fleet is a group of AI-controlled ships that act together under a single set of orders. No special block is required — fleets are created and managed entirely through the **Fleet Panel** (`K`).

## Creating a Fleet

1. Open the Fleet Panel (`K`).
2. Create a new fleet and give it a name.
3. Add ships to the fleet by selecting them from your faction's ship list.
4. The **first ship added becomes the flagship**.

## The Flagship

The flagship is the anchor of the fleet. It determines:

- The reference position for all formation modes.
- The shared target in combined targeting mode.
- The recall destination for carrier operations.

If the flagship is removed from the fleet, the next ship in the list automatically takes over as the new flagship.

## Fleet Types

When creating a fleet you assign it a **type**, which describes its intended role. This is a classification label and does not restrict which commands you can issue.

| Type | Intended Role |
|------|--------------|
| **Assault** | Front-line combat |
| **Defense** | Sector or station guarding |
| **Scouting** | Exploration and reconnaissance |
| **Supporting** | Logistics, repair, escort |
| **Cargo** | Hauling goods between locations |
| **Commerce** | Trade operations |
| **Mining** | Asteroid mining operations |
| **Salvage** | Wreck salvage operations |

## Fleet Commands

Issue commands from the Fleet Panel. Commands are grouped below by function.

### Movement

| Command | Behavior |
|---------|-----------|
| **Idle** | Fleet holds position and ignores enemies |
| **Move** | Fleet moves to the specified sector |
| **Patrol** | Fleet patrols a route between two or more waypoint sectors |
| **Escort** | Fleet follows the flagship; attacks enemies within 1 sector radius of it |

### Combat

| Command | Behavior |
|---------|-----------|
| **Attack** | Fleet moves to target sector and engages enemy ships |
| **Defend** | Fleet moves to sector and attacks nearby enemies; will not chase more than 2 sectors |
| **Sentry** | Fleet stays in place and attacks enemies that come into range |
| **Standoff** | Fleet engages at distance and retreats if enemies close in |
| **Repair** | Fleet disengages combat and prioritises repairs |

### Utility

| Command | Behavior |
|---------|-----------|
| **Mine** | All non-flagship ships mine asteroids in the current sector |
| **Carrier Recall** | All ships return to the pickup rails of the last carrier they docked with |
| **Activate Remote** | Triggers a named inner-ship logic remote on every fleet member |

### Stealth & EW

| Command | Behavior |
|---------|-----------|
| **Activate / Disable Fleet Stealth** | All capable ships turn their Stealth Systems on or off |
| **Interdict / Stop Interdict** | All capable ships enable or disable FTL interdiction |

### Trade

| Command | Behavior |
|---------|-----------|
| **Trade (NPC)** | Fleet moves to fulfill a trade order between two locations |
| **Trade (Active)** | Fleet actively seeks trade runs |
| **Trade (Waiting)** | Fleet waits at faction homebase to fulfill incoming trade orders |

## Formation Modes

Two formation commands keep ships in organized positions relative to the flagship:

| Formation | Behavior |
|-----------|-----------|
| **Sentry Formation** | Holds formation while idle; if enemies are spotted, ships will break out of formation and attack. |
| **Idle Formation** | Holds formation without engaging enemies |

While ships cannot currently engage enemies and remain in formation, the **Idle in Formation** command can be useful in combat for regrouping a scattered fleet.

> **Warning:** Formation modes are experimental and can cause movement glitches, especially with large ships or crowded sectors. Use with caution.

## Combat Settings

Each fleet has a combat engagement setting that controls unprompted aggression:

| Setting | Behavior |
|---------|-----------|
| **Sometimes Engage** *(default)* | Fleet engages enemies opportunistically |
| **Always Engage** | Fleet attacks all enemies on sight |
| **Never Engage** | Fleet ignores all enemies unless commanded |

### Combined Targeting

The **Targeting: combined / separate** button switches it. When **combined targeting** is enabled, all fleet members share the flagship's current target. Every ship in the fleet focuses fire on the same enemy, updated every second. This is effective for quickly destroying individual targets but leaves other nearby threats unaddressed.

## More Fleet Orders

| Order | Page |
|-------|------|
| **Cargo Route**: haul cargo between your stations on its own | [Cargo Routes](02-cargo-routes.md) |
| **Shipyard Repair**: rebuild the fleet's ships at one of your shipyards | [Shipyard Repairs](03-shipyard-repairs.md) |
| **Tactic: ...** and the map's fleet wheel: hold, encircle, escort, escape... | [Fleet Tactics](04-fleet-tactics.md) |

A [Fleet Console](02-cargo-routes.md#fleet-console) block opens a fleet's **Order** list anywhere on a ship or station, shows the fleet's status on a display and passes on orders from logic.

## Carrier Recall

If your fleet ships were launched from a carrier using the [Pickup Rail system](../01-building/02-docking-and-turrets.md), each ship remembers its last docking point. Issue the **Carrier Recall** command to send them all back to their pickup rails automatically.

Ships navigate back individually and re-dock when they arrive. The process completes once all ships are docked.

> Recall only works if the ship has docked to a pickup rail at least once. Ships spawned fresh without a prior docking have no recall point.
