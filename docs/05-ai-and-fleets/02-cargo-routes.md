# Cargo Routes

A cargo route sends a fleet around your stations on its own: it flies to each stop, docks, waits for cargo to move, and moves on. Ships load and unload through [cargo rails](../01-building/02-docking-and-turrets.md#cargo-rails), so you decide what moves with ordinary storage pull filters. Routes keep running while nobody is around (see [Unloaded Routes](#unloaded-routes)).

```svg
<svg width="640" height="250" viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="1" y="1" width="638" height="248" rx="12" fill="#121821" stroke="#2c3b50" stroke-width="2"/>
  <text x="320" y="32" text-anchor="middle" fill="#e8eef7" font-size="20" font-weight="bold">Each Stop of a Route</text>
  <g font-size="14" font-weight="bold" text-anchor="middle">
    <rect x="24" y="70" width="120" height="50" rx="10" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/>
    <text x="84" y="100" fill="#7fdcf2">Traveling</text>
    <rect x="178" y="70" width="120" height="50" rx="10" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/>
    <text x="238" y="100" fill="#7fdcf2">Docking</text>
    <rect x="332" y="70" width="120" height="50" rx="10" fill="#2b2a1a" stroke="#e0b057" stroke-width="2"/>
    <text x="392" y="100" fill="#f0c873">Waiting</text>
    <rect x="486" y="70" width="130" height="50" rx="10" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="2"/>
    <text x="551" y="100" fill="#7fdcf2">Undocking</text>
  </g>
  <g stroke="#8e9bac" stroke-width="3" fill="#8e9bac">
    <line x1="144" y1="95" x2="170" y2="95"/><polygon points="170,89 178,95 170,101"/>
    <line x1="298" y1="95" x2="324" y2="95"/><polygon points="324,89 332,95 324,101"/>
    <line x1="452" y1="95" x2="478" y2="95"/><polygon points="478,89 486,95 478,101"/>
    <path d="M551 120 V170 H84 V128" fill="none"/><polygon points="78,130 84,120 90,130"/>
  </g>
  <text x="318" y="164" text-anchor="middle" fill="#aab7c6" font-size="13">next stop (after the last one, back to the first unless "loop: no")</text>
  <text x="238" y="140" text-anchor="middle" fill="#8e9bac" font-size="12">beside Rail Load / Unload</text>
  <text x="392" y="140" text-anchor="middle" fill="#8e9bac" font-size="12">until any condition holds</text>
  <text x="320" y="210" text-anchor="middle" fill="#8e9bac" font-size="13">Cargo moves while docked: Rail Load fills the ships, Rail Unload empties them.</text>
  <text x="320" y="230" text-anchor="middle" fill="#8e9bac" font-size="13">A stop without load or unload is passed by without docking.</text>
</svg>
```

## Which Block Do I Need?

Neither of these blocks is required: a route can use a station's own name as a stop, and you can give orders and edit routes from the Fleet Panel. They add control on top of that.

| I want to... | Use |
|--------------|-----|
| Send fleets to one particular bay of a station | [Cargo Stop](#cargo-stop) |
| Have logic tell waiting fleets when to leave | [Cargo Stop](#cargo-stop) |
| See which fleets are at a bay or on their way | [Cargo Stop](#cargo-stop) with a Display Module |
| Give a fleet orders, or edit its route, from a block | [Fleet Console](#fleet-console) |
| Run or pause a fleet's route from logic | [Fleet Console](#fleet-console) |
| See a fleet's ships and route status | [Fleet Console](#fleet-console) with a Display Module |
| Recall, move or attack with a fleet from logic | [Fleet Console](#fleet-console) with a Command Module |

In short, a Cargo Stop belongs to a **place**, and a Fleet Console belongs to a **fleet**.

## What You Need

**At each station**

- A ![block:Rail Load] (ships take cargo) or ![block:Rail Unload] (ships drop cargo off), linked (`C`/`V`) to ![block:Storage Unit] blocks.
- A switched-on ![block:Pickup Point] next to each of those rails, so the ships know where to dock.
- Optional: a [Cargo Stop](#cargo-stop) to give one set of docking spots its own name.

**On each ship of the fleet**

- A ![block:Rail Docker] linked to the ship's ![block:Storage Unit] blocks.
- A BOBBY AI Module, like any fleet ship.

The stations must belong to the fleet's faction. A fleet without a faction uses the stations of the faction its owner belongs to.

```scene
{ "height": 340,
  "blocks": [ { "from": [-5,0,-4], "to": [5,0,3], "block": "GREY_HULL" } ],
  "steps": [
    { "text": "Two docking spots on the station: a Rail Load (left) and a Rail Unload (right), each with a Pickup Point beside it.",
      "blocks": [ { "at": [-3,1,0], "block": "RAIL_LOAD", "orient": 12 },
                  { "at": [-3,1,1], "block": "PICKUP_POINT" },
                  { "at": [3,1,0], "block": "RAIL_UNLOAD", "orient": 12 },
                  { "at": [3,1,1], "block": "PICKUP_POINT" } ] },
    { "text": "Link each rail to the station's storage (C on the rail, V on the storage). Click a rail to see its links.",
      "blocks": [ { "from": [-4,1,-2], "to": [-2,1,-2], "block": "STORAGE", "controller": [-3,1,0] },
                  { "from": [2,1,-2], "to": [4,1,-2], "block": "STORAGE", "controller": [3,1,0] } ] },
    { "text": "Optional: a Cargo Stop linked to both Pickup Points names this bay; a Display Module linked to it shows who is here and who is coming.",
      "blocks": [ { "at": [0,1,-3], "block": "FLEET_STATION" },
                  { "at": [-3,1,1], "block": "PICKUP_POINT", "controller": [0,1,-3] },
                  { "at": [3,1,1], "block": "PICKUP_POINT", "controller": [0,1,-3] },
                  { "at": [0,2,-3], "block": "DISPLAY_MODULE", "controller": [0,1,-3] } ] },
    { "text": "A hauler docks with its Rail Docker on the Rail Load. Its own storage is linked to the docker, and fills from the station's storage.",
      "blocks": [ { "at": [-3,2,0], "block": "RAIL_DOCKER", "orient": 8 },
                  { "from": [-4,3,-1], "to": [-2,3,1], "block": "DARK_GREY_HULL" },
                  { "from": [-4,4,-1], "to": [-2,4,1], "block": "STORAGE", "controller": [-3,2,0] } ] } ] }
```

### What Moves

Nothing is set on the route itself: the storage pull filters decide.

| Docked at | Who pulls | Whose filters count |
|-----------|-----------|---------------------|
| **Rail Load** | The ship's storage (linked to its docker) pulls from the station's storage (linked to the rail) | The **ship's** storage |
| **Rail Unload** | The station's storage pulls from the ship's storage | The **station's** storage |

So a hauler that should only carry ore gets an ore filter on its own storage, and a depot that should only take ore gets one on the storage behind its Rail Unload.

## Giving a Fleet a Route

1. Open the Fleet Panel (`K`), select the fleet and click **Order**.
2. Pick **Cargo Route**. The route editor opens.
3. Click **ADD STOP**, then **STATION** to pick one of your stations or Cargo Stops (or **Another name...** to type one).
4. Set the stop's **ACTION** and add leave conditions with **+ CONDITION**.
5. Repeat for each stop, then **SAVE**. The fleet sets off.

A ![block:Fleet Console] opens the same order list for its fleet (see [Fleet Console](#fleet-console)).

| Editor control | What it does |
|----------------|--------------|
| **ADD STOP** | Adds a stop at the end |
| **STATION** | Where the stop is: a Cargo Stop's name, or a station's name |
| **ACTION** | **Pass by: don't dock**, **Load: dock beside Rail Load** or **Unload: dock beside Rail Unload** |
| **+ CONDITION** | Adds a leave condition; the stop ends when **any** of them holds |
| **MIN WAIT** | The fleet stays at least this long, even once a condition holds |
| **DOCK** | How long ships try to dock before they give up and wait undocked |
| **UP** / **DOWN** / **REMOVE** | Reorder or delete the stop |
| **LOOP: ON** / **LOOP: OFF (STOP AT END)** | Start again from the first stop, or end the route after the last |
| **EDIT AS TEXT** | Switch to the text form below |

The **Leg safety** column shows the most dangerous system on the straight line into each stop, from the stop before it (or from the last stop, on a loop): **Safe**, **Unclaimed** or **Dangerous**, with ", raided" for a system raided in the last day. It uses the same colors as the map's route safety tint. A stop whose station can't be found shows "unknown". See [Dangerous Space](../03-world/00-navigation.md#dangerous-space).

Saving a route with no stops ends it.

### Leave Conditions

| Condition | The fleet leaves when... |
|-----------|---------------------------|
| **Time passed...** | That many seconds have passed since it arrived |
| **Cargo full** | Every docked ship's cargo is full |
| **Cargo empty** | The fleet's cargo is empty |
| **Station has at least...** | The station's rail storage holds at least that much of an item |
| **Station has at most...** | The station's rail storage holds at most that much of an item |
| **Cargo Stop signal on** | Logic has switched the stop's Cargo Stop on (see [Cargo Stop](#cargo-stop)) |

A stop with no conditions ends as soon as the fleet gets there. Give load and unload stops a time limit as well, so a station that runs dry doesn't hold the fleet forever.

### Route Text

**EDIT AS TEXT** shows the route as one stop per line: the station's name, a colon, then the action and conditions separated by commas.

```text
# Haul ore home, and wait for the refinery to call for more
Ore Depot: load, full, 120s
Home: unload, empty, 120s, min 30s
Home: signal, 600s
```

| Part | Meaning |
|------|---------|
| `load` / `unload` | Dock beside Rail Load / Rail Unload |
| `60s` | Leave after 60 seconds |
| `full` / `empty` | Cargo full / cargo empty |
| `Iron Ore >= 500`, `Iron Ore <= 0` | The station's rail storage holds at least / at most that many (an item name or block ID) |
| `signal` | The Cargo Stop's signal is on |
| `min 30s` | Stay at least 30 seconds |
| `dock 60s` | Give up docking after 60 seconds |
| `loop: no` | On its own line: run the route once |
| `#` | Starts a comment |

## Watching a Route

The route's progress shows in the route editor and on linked displays, for example `Stop 2/3: Docking at Home` or `Waiting at Ore Depot (unloaded)`. Common problems show there too:

| Status | Fix |
|--------|-----|
| `No station of ours is named "..."` | Check the stop's spelling, and that the station or Cargo Stop belongs to the fleet's faction |
| `... has no pickup point next to a Rail Load block` | Put a switched-on Pickup Point next to the station's Rail Load (or Rail Unload) |
| `... has no rail docker` | Give that ship a Rail Docker linked to its storage |
| `... failed to dock: ...` | The ship couldn't reach the Pickup Point; clear the way or move the bay outward |
| `Waiting for shipyard repairs` | The fleet is at a shipyard (see [Shipyard Repairs](03-shipyard-repairs.md)); the route picks up again afterwards |

Any other fleet order (Move, Attack, Idle...) pauses the route. Run it again from a Fleet Console, a Command Module or by saving it again.

## Unloaded Routes

Routes don't stop when nobody is near. While the fleet and the station are unloaded, ships don't actually dock: the same storage pulls run between the saved ships and station instead, so cargo still moves on time.

- The **signal** condition only works while the station is loaded.
- Unloaded routes, like [unloaded factories](../04-manufacturing/01-factories.md#unloaded-production), only run while a member of the faction (or the owner) has been online recently: 48 hours by default.

## Cargo Stop

![block:Cargo Stop] marks a docking bay that routes can use as a stop. Without one, a route uses any Pickup Point on the station.

1. Place it on the station and press `R` on it to name the bay, for example `Ore Bay`. Names can't contain `:`, `,` or `#`.
2. Link (`C`/`V`) it to the Pickup Points of that bay.
3. Pick the name as a **STATION** in the route editor.

One bay can do both jobs: a load stop docks at the linked Pickup Points beside a Rail Load, an unload stop at those beside a Rail Unload.

`R` also shows how many docking points it has: `Docking points: 2 next to a Rail Load, 1 next to a Rail Unload`.

| Link | Effect |
|------|--------|
| **Logic into it** (`C` on a logic block, `V` on the Cargo Stop) | On: ends the **signal** condition of fleets waiting here |
| **Activation Module next to it** | On while a route fleet is in the bay |
| **Display Module** linked from it | Shows its name, docking points, the fleets here and the fleets inbound |
| **Command Module** linked to it | Switches its signal on or off (**Set Active**, **Toggle Active**) |

Two Cargo Stops with the same name are both valid: each fleet goes to the nearest one.

## Fleet Console

![block:Fleet Console] commands one fleet from any ship or station: you give it orders by hand, and logic can too.

- `R` on it picks its fleet the first time. After that it opens the same **Order** list as the Fleet Panel, with every order for that fleet, including **Cargo Route**.
- **Change Fleet**, at the top of that list, gives the console another fleet.
- Link a ![block:Display Module] from it to show the fleet's name, ship count (nearby and docked) and route status.

```scene
{ "height": 280,
  "blocks": [ { "from": [-3,0,-2], "to": [3,0,2], "block": "GREY_HULL" } ],
  "steps": [
    { "text": "A Fleet Console with a Display Module linked to it shows the fleet and its route.",
      "blocks": [ { "at": [0,1,0], "block": "FLEET_CONSOLE" },
                  { "at": [0,2,0], "block": "DISPLAY_MODULE", "controller": [0,1,0] } ] },
    { "text": "A Button linked into the console runs the route while on and pauses it while off.",
      "blocks": [ { "at": [-2,1,0], "block": "BUTTON", "controller": [0,1,0] } ] },
    { "text": "An Activation Module next to the console pulses when the fleet arrives here, and when a route that doesn't loop finishes.",
      "blocks": [ { "at": [1,1,0], "block": "ACTIVATION_MODULE" } ] },
    { "text": "A Command Module linked to the console gives the fleet orders (below).",
      "blocks": [ { "at": [2,1,1], "block": "COMMAND_MODULE" },
                  { "at": [0,1,0], "block": "FLEET_CONSOLE", "controller": [2,1,1] } ] } ] }
```

| Link | Effect |
|------|--------|
| **Logic into it** | On: runs the fleet's route. Off: pauses it |
| **Activation Module next to it** | A pulse when the fleet arrives at the console's station or ship, and when a non-looping route finishes |
| **Display Module** linked from it | Shows the fleet, its ships and its route status |
| **Command Module** linked to it | Gives the fleet orders, listed below |

### Command Module Orders

Link a [Command Module](../06-logic/00-logic-basics.md#command-modules) to a Fleet Console to give its fleet orders from logic:

| Command | Effect |
|---------|--------|
| **Run / Pause Route** | Runs or pauses the route |
| **Toggle Route** | Pauses a running route, runs a paused one |
| **Recall Fleet** | Sends the fleet to the console's sector |
| **Move Fleet To Sector** | Sends the fleet to a sector |
| **Attack Sector** | Sends the fleet to attack a sector |
| **Defend This Sector** | Sends the fleet to defend the console's sector |
| **Idle Fleet** | Stops the fleet where it is |

Every order that sends the fleet somewhere pauses its route, so the route doesn't pull it straight back. **Run / Pause Route** resumes it.

/// caption
Example: a Button on the bridge linked to a Command Module set to **Recall Fleet** calls your haulers home; a second one set to **Run / Pause Route: RUN** sends them back to work.
///
