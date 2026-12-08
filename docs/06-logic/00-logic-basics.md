# Logic: Basics

StarMade has a fully integrated, **Turing-complete logic system**. You can build anything from a simple light switch to a fully functional CPU using logic blocks connected to each other.

## Core Concept: Signals

Every logic block outputs one of two states: **ON** or **OFF**. These states propagate through connections to other blocks.

## The Activation Block

The most important block in the logic system is the **Activation Block**. It acts as both a switch and a signal carrier.

- Press `R` on it to manually toggle it **ON** or **OFF**.
- When ON, it sends an ON signal to every block connected to it.
- When OFF, it sends an OFF signal (or no signal) to connected blocks.

Activation blocks can be linked to:
- Other activation blocks
- Doors
- Lights
- Weapon computers (fire/stop)
- Gravity modules
- And any other activatable block

## Connecting Blocks

All logic connections use the same two-step process:

| Step | Key | Action |
|------|-----|--------|
| 1 | `C` | **Select** the block that will *send* the signal |
| 2 | `V` | **Connect** the selected block to the block that will *receive* the signal |

A visual indicator (colored box) appears on connected blocks to show the connection.

To remove a connection, select the source block with `C` again and then press `V` on the connection target while it is already connected.

## Example: Remote Light Switch

## Chain Connections

You can create chains — activation block A → activation block B → light. When A is toggled, B receives the signal and passes it to the light.

This lets you build **remote switching panels**, **interlocked doors**, and **complex trigger sequences** from a single input.

## Connecting to Weapon Computers

Linking an activation block to a **weapon computer** fires that weapon while the activation block is ON, and stops it when OFF. This enables:

- Automated firing sequences
- Logic-triggered turrets
- Shoot-when-condition-met circuits

## Gravity Modules

Activation blocks can be linked directly to **Gravity Modules** to toggle gravity on or off. Note: the activation block must currently be directly connected to the gravity module (not through intermediate blocks).

## Command Modules

The **Command Module** block lets you send pre-configured commands to other systems on your ship or station. Unlike activation blocks (which only send ON/OFF signals), command modules execute specific actions like switching reactor configurations, toggling AI modes, or controlling shipyard operations.

### Setup

1. Place a **Command Module** block.
2. Connect it to a supported target block using `C` (on the command module) then `V` (on the target).
3. Press `R` on the command module to open its interface and configure the command.
4. Select a command type and set any required parameters.
5. Click **Execute** to run it manually, or trigger it via a logic signal.

When triggered by logic, there is a **500 ms cooldown** between executions to prevent spam.

### Supported Targets

#### Bobby AI Module

| Command | Effect |
|---------|--------|
| Toggle AI | Flip AI on/off |
| Activate AI | Explicitly set AI on or off |
| Target Type | Set what the AI targets: Any, Selected Target, Stations, Ships, Missiles, Astronauts, Asteroids |
| Type | Set AI behavior: Ship, Fleet, Turret |
| Target Priority | How the AI picks among valid targets |
| Keep Target | Whether it keeps its target until it is lost |
| Minimum Range / Maximum Range | Its engagement range (Auto = weapon range) |
| Toggle Focus Group | Turn a focus-fire block group on or off |
| Combat Movement | Auto, Orbit, Hold, Line or Broadside |
| Stance | Balanced, Defensive or Aggressive: when it retreats |
| Engagement Range | Auto, Kite or Brawl |
| Evasion | Auto or Off |
| Support Allies | Whether it helps struggling allies and retreats to repair ships |
| Support Role | Auto, Repair or Combat |

See [Ship & Turret AI](../02-ships/10-ship-ai.md#the-ai-panel) for what each setting does.

#### Reactor

| Command | Effect |
|---------|--------|
| Set Active Reactor | Switch to a specific reactor tree by ID |
| Next Reactor | Cycle to the next reactor |
| Previous Reactor | Cycle to the previous reactor |
| Reboot Reactor | Reboot the active reactor |

#### Shipyard Computer

| Command | Effect |
|---------|--------|
| Create New Design | Start a new shipyard design |
| Load Design | Load an existing design |
| Unload Design | Unload the current design |
| Spawn Design | Build the loaded design as a new ship |
| Deconstruct | Deconstruct a docked ship into a design |
| Deconstruct & Recycle | Deconstruct and recycle materials |
| Catalog to Design | Convert a catalog blueprint to a design |
| Blueprint to Design | Convert a blueprint to a design |
| Design to Blueprint | Save a design as a blueprint |
| Repair from Design | Repair a structure using its design as a template |

#### Warp Gate Computer

| Command | Effect |
|---------|--------|
| Set Target Sector | Set the warp destination coordinates |
| Activate | Turn the gate on or off |
| Toggle | Flip the gate state |

#### Rail-Docked Entities (Turrets, etc.)

Any block that can dock to a rail can be controlled:

| Command | Effect |
|---------|--------|
| Activate AI | Set docked entity AI on or off |
| Toggle AI | Flip docked entity AI state |
| Set Powered | Control power transfer to the docked entity |
| Toggle Powered | Flip power transfer state |
| Reset Rail | Reset turret to its default position and rotation |

#### Jump Drive Computer

| Command | Effect |
|---------|--------|
| Jump | Jump (to the coordinates on a linked display, the waypoint, or straight ahead) |
| Jump To Sector | Jump toward a sector, as far as the drive reaches |
| Set Auto-Charge | Turn automatic charging on or off |

#### Jump Inhibitor Computer / Stealth Computer

| Command | Effect |
|---------|--------|
| Set Inhibitor / Set Stealth | Turn it on or off |
| Toggle Inhibitor / Toggle Stealth | Flip it |

#### Thrusters and Repulsors

Link to a Thruster Module or Repulsor:

| Command | Effect |
|---------|--------|
| Set Thrust Balance | Bias thrust toward one axis, or spread it evenly |
| Set Rotation Balance | Trade linear thrust against turning power |
| Set Hover Ride Height | How high repulsors hold the craft above the surface |
| Set Hover Drag | How hard repulsors slow the craft as it speeds up over a surface |
| Set Hover Slope Follow | Bank with the ground, or stay level |

#### Fleet Console

Orders for the console's fleet: Run / Pause Route, Toggle Route, Recall Fleet, Move Fleet To Sector, Attack Sector, Defend This Sector and Idle Fleet. See [Cargo Routes](../05-ai-and-fleets/02-cargo-routes.md#command-module-orders).

#### Anything Else That Switches On and Off

Doors, lights, logic blocks, Fleet Stations and other blocks that can be switched on and off take **Set Active** and **Toggle Active**.

### Use Cases

- **Automated turret control** — logic circuit detects an enemy, command module activates turret AI and sets targeting mode.
- **Reactor switching** — a button on the bridge cycles between combat and travel reactor configurations.
- **Shipyard automation** — logic triggers spawn a design when resources are ready.
- **Warp gate networks** — command modules set destination coordinates before activating the gate.

## Wireless Transceiver

The **Wireless Transceiver** sends logic signals and Display Module text across the galaxy, with no links needed between the two ends. Press `R` on it to set:

- **Channel name** and **password**. Transceivers with the same channel name and password share a channel.
- **Transmit** or **Receive** mode.

In **Transmit** mode, a logic signal into the transceiver turns the channel on or off. When the channel turns on, the text of a Display Module placed next to the transceiver is sent too.

In **Receive** mode, the transceiver follows the channel and passes it on to the blocks it is linked to. Received text is written into linked Display Modules.

## Waypoint Marker

The **Waypoint Marker** marks its position on the navigation HUD while it is active. Switch it on with a logic signal or from its `R` dialog, where you also set:

- The **marker text** (left blank, it shows the structure's name).
- Who can see it: your **faction**, your **faction and allies**, or **everyone**.

Permission Modules next to the marker decide who else may edit it. On a structure with no faction, the marker is visible to everyone. While inactive it is purely decorative.

## Sensors

A **Sensor** checks the condition of a linked system and sends a signal through a touching Activation Block. Besides reactors, shields, doors, the stealth computer, the jump drive and cargo, it can read:

- **Heat Sinks:** how full of heat your ship is, from 0% (cool) to 100% (no heat capacity left).
- **Missile Capacity Modules:** your ship's missile capacity.

## Display Module Variables

Display Modules can show live ship values with variables in square brackets. Besides the existing variables, these are new:

| Variable | Shows |
|----------|-------|
| `[power:category]` | Power use of one category, in e/s |
| `[powerPercent:category]` | Power use of one category, as a percentage of reactor recharge |
| `[heatCapacity]` / `[heatCapacityMax]` | Current and maximum heat capacity |
| `[repairCapacity]` / `[repairCapacityMax]` | Current and maximum repair paste capacity |

Power categories: `thrust`, `shields`, `jumpdrive`, `cannons`, `beams`, `missiles`, `pulse`, `scanner`, `stealth`, `miningbeams`, `supportbeams` and `warpgate`. The Display Module's edit dialog lists every variable.

## Tips

- Connections are not affected by distance — a block on one end of your ship can control something on the other end.
- You can connect one source block to **many** targets — useful for turning on all lights at once.
- Multiple sources can connect to the same target block.
- Connections survive reloads and blueprint saves (if both blocks are included in the blueprint).

For more complex logic (NOT, AND, OR, DELAY gates), see [Logic: Gates](01-logic-gates.md).
