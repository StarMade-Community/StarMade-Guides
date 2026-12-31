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

### Linking Many Blocks at Once

In **advanced build mode** (hold `Left Ctrl`, or `-` on a Mac), a brush bigger than one block makes `C` and `V` work on every logic block in the brush's box. An outline shows which blocks will be taken.

| Selected with `C` | Pointed at with `V` | Result |
|-------------------|---------------------|--------|
| One block | A box | The block is linked to everything in the box |
| A box | One block | Everything in the box is linked to that block |
| A box | A box of the same size | Linked one to one |

One-to-one links follow what you see: top left goes to top left, and the farthest block at the bottom right goes to the farthest block at the bottom right.

- **Link everything to everything:** with a box selected, point at another box and press `Shift` + `V`. The sizes don't have to match.
- **Link the other way round:** hold the advanced build mode key and press `X` (**Jump to module**) to make the blocks you point at control the selected ones. This is a quick way to give one block several sources.
- **Remove links:** repeat the same step. If all of the links already exist, they are removed.

One key press can make at most 4096 links.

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

#### Cargo Fleet Console

Orders for the console's fleet: Run / Pause Route, Toggle Route, Recall Fleet, Move Fleet To Sector, Attack Sector, Defend This Sector and Idle Fleet. See [Cargo Routes](../05-ai-and-fleets/02-cargo-routes.md#command-module-orders).

#### Anything Else That Switches On and Off

Doors, lights, logic blocks, Cargo Stops and other blocks that can be switched on and off take **Set Active** and **Toggle Active**.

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

## Logic Array Controller

The **Logic Array Controller** copies the ON/OFF pattern of a whole group of logic blocks to another group of the same size, on the same structure or on another one.

### Choosing the Blocks

1. In build mode, press `R` on the controller and choose **Select Blocks**.
2. Click two opposite corners of the box. It can be up to **16 blocks** along each side.
3. Click the corner that counts as the first block.
4. If asked, click the way the first row runs, and then the way to the next row.

The order matters: the first block of one box is copied to the first block of the other, and so on along the rows.

### Sending a Pattern

Every sender and receiver needs its own controller with its own box.

- **Same structure:** select the sending controller with `C` and press `V` on the receiving one.
- **Another structure:** select the sending controller with `C`, press `V` on a **Logic Beam**, and aim the beam at the receiving controller.

Then send an ON signal into the sending controller, for example from a button. Each signal copies the pattern once; later changes are not sent until the next signal.

### Good to Know

- Both boxes must have the same width, height and depth, counted in the order you picked.
- Only logic blocks are affected. Empty spaces and other blocks in the box are skipped.
- A receiver does not pass the pattern on by itself. Send a signal into it to copy its pattern further.

### Example: Copying Switches to Another Ship

1. Place a row of eight Activation Blocks on each ship, with a Logic Array Controller near each row.
2. Press `R` on each controller and select its row, starting from the same end.
3. On the sending ship, link a button to the controller, and the controller to a Logic Beam.
4. Aim the beam at the other ship's controller, set your switches and press the button. The other row now matches yours.

## Logic Sequencer

The **Logic Sequencer** runs a program you build out of logic blocks. The program is a box of flip-flops, Activation Blocks or other logic blocks, and **each row is one step**. The sequencer only steps through it: your own gates still make the decisions, and your flip-flops still hold the memory.

### Setting It Up

1. Build the program: one row for each step, all rows the same length. A row can be up to 16 blocks long, and a program up to 256 steps (16 layers of 16 rows).
2. In build mode, press `R` on the sequencer and choose **Select Program**. Pick the box as you would for a Logic Array Controller. The first row you pick is step 1.
3. Place a **Logic Array Controller** and select a **single row** of the same length as its box. This is the output row.
4. Link the sequencer to that controller with `C` and `V`, and wire each block of the output row to whatever it should control.

Each ON signal into the sequencer goes on one step and copies that step's row to the output row. After the last step it starts over. For a program that runs by itself, send it signals from a clock.

While you look at the sequencer in build mode, a white frame shows the row it is at. The `R` dialog shows the step number.

### Jumping to a Step

Press `R` and choose **Select Jump Input** to pick a row of logic blocks that decides the next step. The sequencer reads them as a binary number when it gets a signal: the first block counts 1, the next 2, then 4, 8 and so on.

- **All off:** go on to the next step.
- **Any other number:** go to that step. 1 starts the program over, and 5 (the first and third block on) goes to step 5.

Drive the jump input from your own gates to make decisions, such as repeating a step until a sensor turns on. While the number stays the same, every signal goes to that same step.

### Good to Know

- Change the blocks of the program at any time, even with another Logic Array Controller. The sequencer reads a row when it gets to it.
- Picking a new program or jump input starts the program over from the first step.
- The sequencer can also be linked to a Logic Beam, to send its steps to a controller on another structure.

### Example: An Airlock Cycle

1. Build four rows of three Activation Blocks. The columns stand for the inner door, the outer door and a warning light. An ON signal closes a door, and OFF opens it.
2. Set the rows like this:

| Step | Inner door | Outer door | Light |
|---|---|---|---|
| 1: inside | OFF (open) | ON (closed) | OFF |
| 2: sealed | ON (closed) | ON (closed) | ON |
| 3: outside | ON (closed) | OFF (open) | ON |
| 4: sealed | ON (closed) | ON (closed) | ON |

3. Select the rows as the program of a sequencer, and link the sequencer to a controller whose box is a row of three Activation Blocks.
4. Link those three blocks to the inner door, the outer door and the light.
5. Link a button to the sequencer. Each press goes on to the next part of the cycle.

## Logic Number Link

The **Logic Number Link** turns a row of logic blocks into a number for your displays, or a number from your displays into a row of logic blocks. It works with the same variables as the `[set:name=value]` and `[var:name]` tags on displays.

### Setting It Up

1. Press `R` on the block while in build mode and type the **variable name**. Use only letters, numbers and `_`, and don't start with a number.
2. Choose a direction:
   - **Blocks to Variable:** each ON signal stores the number of the blocks in the variable.
   - **Variable to Blocks:** each ON signal switches the blocks to the number in the variable.
3. Choose **Select Blocks** and pick up to 32 logic blocks as you would for a Logic Array Controller.

To change the name or direction later, press `R` again and choose **Save**.

### How the Blocks Count

The blocks are a binary number, as in the jump input of a Logic Sequencer: the first block counts 1, the next 2, then 4, 8 and so on. Four blocks count up to 15, and eight up to 255.

### Good to Know

- It only does something when it gets an ON signal. For a number that keeps up by itself, send it signals from a clock.
- Displays that show the variable with `[var:name]` or use it in math, such as `[=name*2]`, change by themselves.
- **Variable to Blocks** can also read ship stats that displays use in math, such as `speed`. A variable with the same name comes first.
- Fractions are rounded down. If the number is negative or too big for the blocks, they stay as they are and a message shows over the block.
- The blocks are read as they are when the signal arrives. If the same signal also changes them, put a Delay block in front of the number link.

### Example: A Counter That Jumps

1. Put the text `[set:count=[=count+1]]` on a display, place an Activation Block touching it, and link that block to a second display. Each ON signal into the Activation Block now adds 1 to `count`.
2. Set a number link to `count`, **Variable to Blocks**, with a row of four flip-flops.
3. Pick the same four flip-flops as the jump input of a Logic Sequencer.
4. Send the signal to the Activation Block first, then through a Delay block to the number link, and through a second Delay block to the sequencer. The sequencer now goes to the step the display counted to.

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
