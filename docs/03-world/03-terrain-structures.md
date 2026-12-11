# Terrain Structures

Terrain structures are builds that generate on planets by themselves: ruins, outposts, wells, whole towns. You build one in creative mode like anything else, save it as a template, and turn it into a structure with the **Structure Workshop** (main menu → **Tools and Mods** → **Structure Workshop**).

There are two kinds:

- **Structures**: one build, placed as-is. A ruin, a tower, a crashed ship.
- **Multi-part structures**: a set of pieces (a plaza, streets, houses, dead ends) that snap together into a different layout every time. Use these for towns and bases.

## Quick start

1. In creative mode, build your structure on a flat area of a planet.
2. Open the [build tools](../01-building/00-advanced-building.md#selection), click **Copy** and drag a box around the build, then click **Save** and give the template a name. It is saved as a `.smtpl` file in your `templates` folder.
3. From the main menu, open **Tools and Mods** → **Structure Workshop** and click **Import template (.smtpl)...**. Pick your template and choose a name for the structure.
4. Check it in the 3D preview. If it has spawn points or loot boxes, set what they do on the right and click **Save**.
5. To make it spawn on planets, click **Copy planet feature** and paste the line into the `SURFACE_SCATTER` step of a planet type (see [Putting structures on planets](#putting-structures-on-planets)).

## The special blocks

Five blocks only make sense in a structure. All of them are in the creative inventory.

| Block | What it does when the structure generates |
| -- | -- |
| **Terrain Placeholder** | Becomes whatever the ground is at that spot: grass on a grassy planet, sand in a desert. Use it for foundations, paths and anything that should blend into the planet. |
| **Structure Spawn Point** | Isn't placed. Spawns NPCs or creatures there instead. Each spawn point has a **group** (0–31), and you set what each group spawns in the Workshop. |
| **Loot Box** | A chest that fills itself from a loot table. Each loot box has a group (0–31), and you pick a loot table per group in the Workshop. A group with no table uses the default chest loot. |
| **Module Joint** | Isn't placed. Marks where pieces of a multi-part structure connect. Each joint has a **connector tag**, a short piece of text like `street` or `stairs_down`. |
| **Air Placeholder** | Becomes air, clearing any ground or stone there. Empty space in your build is normally left alone, so use it for a few hollow spots, like a cave mouth in a rock pile. To hollow out a whole buried building, turn on **Clear area** instead (see the Structure page). |

To set a spawn point's group or a joint's tag, look at the block in creative mode and press **Activate** (`R` by default). Loot boxes have a **Set Loot Group** button in their inventory panel instead (creative mode only).

Groups are per structure. Group 0 in your ruin and group 0 in someone else's tower are unrelated, so you never need to coordinate numbers with other builders.

## Building tips

- **Keep it within 65 × 33 × 65 blocks** (width × height × depth). The planet generates in 32-block chunks, and a structure is only guaranteed to fit in the chunks right around where it lands. Anything bigger may be cut off at chunk borders. The Workshop warns you when a structure is too big. For anything larger, make a multi-part structure.
- **The bottom layer sits on the ground.** The lowest layer of your build replaces the top layer of ground where the structure lands. Give it a floor or foundation of Terrain Placeholder so the edges blend in.

## The Structure Workshop

The left side lists every structure in your `blueprints-terrain` folder. Multi-part structures are marked **[multi-part]**, and their pieces are listed underneath. Click anything to see it in the 3D preview (drag to orbit, scroll to zoom).

### Structure page

The header shows the structure's size and block count, and any joint tags it has.

- **Spawn points** lists only the groups your spawn point blocks actually use, with how many blocks use each one. For each group, pick:
  - **Type**: `CHARACTER` for a humanoid NPC, or `CREATURE_RANDOM` for a random hostile creature. Leave it blank to spawn nothing.
  - **Count**: how many spawn at each spawn point in the group.
  - **Name**: the name they show.
  - **Repeat (s)**: `0` spawns them once. Any other number spawns them again every that many seconds.
  - **Limit**: the most creatures one spawn can create, across the whole group. `0` means no limit.
  - **Role**: `OUTFITTER` turns a `CHARACTER` into an equipment shopkeeper.
- **Loot boxes** lists the loot groups in use. Pick a loot table for each, or leave it blank for the default chest loot.

- **Clear area**: every empty cell inside the structure's box becomes air when it is placed, so a building buried in a hillside or underground comes out hollow and walkable. Leave it off for trees, rocks and anything that sits on a slope: with it on, they would cut a box-shaped hole in the ground around them. For a multi-part structure, set it on each piece that needs it.

Click **Save** to save the tables and Clear area. To change the build itself, edit it in game, save the template again and import it again under the same name.

## Multi-part structures

A multi-part structure grows from one **start piece**. Each Module Joint on a placed piece looks for another piece with a joint of the **same tag**, and connects the two pieces there. It keeps going until it hits a limit, then closes off any joints still open with dead-end pieces.

### Making one

1. Click **New multi-part structure...** and give it a folder name, like `contest/desert_town`.
2. Build each piece in game and save each as its own template: a plaza, a straight street, a crossing, a few houses, a street end.
3. Import each piece **into that folder**. The import dialog suggests the selected folder.
4. Click the multi-part structure in the list, set it up (below) and click **Test generate**.

### Placing joints

- Put a Module Joint **on the outer edge of the piece**, where another piece should attach.
- **The way the joint faces matters.** It must face straight **out** of the piece, through the doorway or opening it is for. See [Which way joints face](#which-way-joints-face).
- **Give every opening its own joint.** Nothing can attach to a doorway without one, so a corridor with a joint at only one end is a dead end.
- When two pieces connect, their two joints end up in the **same block**, facing opposite ways. So the pieces overlap by that one block row at the seam.
- Joints are never placed in the world. What goes in their block instead is the **Joints** setting: by default the block behind the joint, inside its own piece. So a joint set into a road deck becomes deck, and a joint in a doorway, with air behind it, stays open.
- Use tags to say what goes where. For example: tag `street` on street ends, so streets connect to streets, and tag `house` on the sides of streets and on house doors, so houses line the streets.
- A tag can use letters, digits, `.`, `_` and `-`, and capitals don't matter. For a joint that fits several tags, use `*` for any text, `?` for any one character, or `|` for "or": `street|house` fits both.

#### Which way joints face

To connect two pieces, the game turns the new piece until its joint faces the **opposite way** to the joint it is joining. Pieces only turn left and right. They are never tipped over.

| Joint faces | Connects to |
| -- | -- |
| **Sideways** | Any other sideways joint. The new piece is turned to line up. |
| **Up** | Only a joint that faces down. |
| **Down** | Only a joint that faces up. |

A joint that faces the wrong way puts the next piece in the wrong place. Usually that overlaps the piece it is joining, so the game refuses it and nothing attaches. Otherwise it attaches off to one side of the doorway.

#### Stacking pieces

To put one piece above another, such as a room over a staircase, put a **down-facing** joint on the bottom of the upper piece and an **up-facing** joint with the same tag on the top of the lower one. Pieces joined this way stay exactly where the joint puts them, even with **Follows ground** on.

### Settings

| Setting | Meaning |
| -- | -- |
| **Starts from** | The piece every layout grows from, e.g. the town plaza. It only appears once, unless you also tick **Use** for it. |
| **Max modules** | Stop growing after this many pieces. |
| **Max depth** | Stop growing this many connections away from the start piece. |
| **Max radius** | No piece reaches further than this many blocks from the start (16–256). |
| **Max step** | How far a piece that follows the ground may step up or down from the piece it joins (0–16, default 1). |
| **Stairs** | Smooths the one-block ledges that pieces following the ground leave on slopes. **wedge** puts a wedge of the floor's own block at each ledge, **slab** a half slab. A block with no wedge falls back to its half slab, and a block with neither keeps the ledge. Default **off**. See [Slopes and stairs](#slopes-and-stairs). |
| **Settle** | Where a piece that follows the ground comes to rest on a slope. **average** (the default) sits it on the average height of the ground under it, so its downhill side floats. **lowest** sits it on the lowest ground under it, so nothing floats and its uphill side sinks into the slope instead. |
| **Skirt** | Tick **Fill under pieces** to build the ground up under every piece, so nothing is left hanging over a gap. **taper** is how many blocks out from each piece the filled ground slopes back down (one block down per block out). Off by default. See [Gaps under pieces](#gaps-under-pieces). |
| **Joints** | What goes where a joint block was. **auto** (the default) copies the block behind the joint, inside its piece, or the most common block beside it if there is none behind; a joint with nothing around it leaves its block empty. **empty** always leaves it empty. Type a block id (or a block name such as `GRASS`) to put that block there. |

For each piece:

| Column | Meaning |
| -- | -- |
| **Use** | Whether the piece can be picked at all. |
| **Weight** | How often it gets picked compared to other pieces that fit the same joint. A street with weight 10 is picked twice as often as a house with weight 5. |
| **Max** | The most times the piece can appear in one structure, including as the start piece or as a terminator. Leave it blank for no limit. Good for loot and trap rooms. It's a cap, not a guarantee. |
| **Terminator** | Only used to close off joints that are left open when growth stops, like a street end or a wall. Terminators are never used to keep growing. Keep them small: see [Rooms and dead ends](#rooms-and-dead-ends). |
| **Follows ground** | The piece settles onto the terrain under it, stepping up or down by at most **Max step** from the piece it joins. A piece with exactly two joints (a street) becomes a ramp: the end that joins stays put and the far end moves toward the ground, so the street climbs or drops by up to **Max step**. Any other piece (a crossing, a plaza) stays flat and moves as a whole. Turn it on for streets, paths and walls, and leave it off for buildings. A building attached to a street sits at the street's height where they join. |
| **Joint tags** | The tags this piece's joints use. |

#### Rooms and dead ends

Terminators only get a turn once growth has stopped, and growth often stops because nothing else fits. A large piece won't fit there either, so **a big room marked Terminator rarely appears**.

- **Rooms:** leave **Terminator** off and give them a **Max**, like `1`. A room with only one joint already works as a dead end.
- **Dead ends:** mark a small piece, like a wall plug or a street end, as the **Terminator**. Leave its **Max** blank, or it runs out and leaves joints open.

#### Slopes and stairs

A flat street only fits where the ground under its joints and its middle is within about **Max step** of where it would sit. On a steeper slope it is refused, and the street ends there. To let streets climb hills, add **stairs** or a **ramp**: a piece with **Follows ground** on whose two street joints sit at different heights, with its floor rising between them. It is checked against the ground the same way, so it only gets used where the slope matches it, in either direction. Give it a lower weight than plain streets so it shows up only where it's needed.

A street that ramps rises one block at a time, so its floor has a ledge every few blocks. Set **Stairs** to **wedge** to fill each ledge with a wedge of the floor's own block, so the street becomes a smooth ramp you can walk up. Stairs also go where a flat piece and the piece next to it ended up one block apart. They only go on the walkable floor: the floor is the layer the joints sit in or stand on, and a cell counts as walkable only if nothing is built on it, so railings and walls never get stairs. Ledges higher than one block are left as they are.

#### Gaps under pieces

A piece that follows the ground sits on the layer at the bottom of the columns under its joints and its middle. That layer goes into the top block of the ground. For a raised piece, such as a walkway on pillars or a platform, those columns often only reach down to the deck. The piece then sinks until its deck is in the ground and buries its own pillars. Put a **Terrain Placeholder** at the bottom of each of those columns, level with the pillar feet. That moves the ground line down to the feet, and in the world the placeholder just becomes the planet's surface block.

A flat piece on a slope still sits level, so with **Settle** on **average** its downhill side ends up above the ground. There are two ways to close that gap:

- **Settle: lowest** drops the piece until nothing floats, and its uphill side goes into the slope. This suits low pieces such as plazas and streets.
- **Skirt** builds the ground up under the piece, up to the layer the piece sits on, and slopes it back down around the piece over **taper** blocks. This suits raised pieces and buildings, which would rather stand on a mound than be half buried. The skirt only fills empty space, never water, and fills at most 32 blocks deep, so a piece hanging over a cliff keeps its gap. Each filled column is topped with the ground's own top block (grass, sand, snow) with what lies under it (soil, rock) below, and the grass it covers turns to soil.

You can use both at once. The skirt then only has to fill what is left.

Below the table, the Workshop checks your tags. If a joint's tag has no piece in use that fits it, that joint will always stay open, and the check tells you which pieces have it.

### Test generate

**Test generate** saves your settings, grows one layout on flat ground and shows it in the preview. Click it again for a different layout. In the real game, each spot on a planet gets its own layout, and pieces that follow the ground settle onto the terrain. Stairs, Settle and Skirt only change anything on uneven ground, so you see them in the game, not in the test.

## Putting structures on planets

Structures spawn where a planet type lists them as a **feature**. Click **Copy planet feature** in the Workshop to copy a ready-made line, for example:

```xml
<Feature key="contest_desert_town" type="contest/desert_town" chance="0.0000038" spacing="256"/>
```

### Where the line goes

Features are grouped into `<Step>` blocks inside `<Features>`. Your line must go **inside the `SURFACE_SCATTER` step**:

- **Not directly under `<Features>`.** A feature outside any `<Step>` is silently ignored, so the structure never spawns.
- **Not in `UNDERGROUND_ORES`.** That step rolls against every solid block underground. A multi-part structure there stops the planet type from loading.

Put it first in the step. Trees and other spaced features compete for the same spots, and the first one listed wins.

Don't edit the files in `data/config/planets/`, because updates overwrite them. Copy the planet file into `customPlanetConfig/planets/` and keep the same filename, then edit the copy. The copy replaces the built-in one. For example, to add a structure to normal terrestrial planets, copy `data/config/planets/terrestrial.xml` to `customPlanetConfig/planets/terrestrial.xml` and change its `SURFACE_SCATTER` step like this:

```xml
<Features>
  <Step name="UNDERGROUND_ORES">
    ...
  </Step>

  <Step name="SURFACE_SCATTER">
    <Feature key="contest_desert_town" type="contest/desert_town" chance="0.0000038" spacing="256"/>
    <!-- the existing trees, grass and rocks stay below -->
    ...
  </Step>
</Features>
```

Each `key` must be unique within its step. Your copy doesn't get changes from game updates, so check the new `data/config/planets/` file after an update. `data/config/customPlanetConfigHOWTO.txt` has more on planet files.

### Feature attributes

| Attribute | Meaning |
| -- | -- |
| `type` | The structure's name, as listed in the Workshop. |
| `spacing` | The planet is divided into a grid of squares this many blocks wide, with at most one structure per square. |
| `chance` | Chance per block. The game multiplies it by `spacing × spacing` to get the chance per square, so the copied line uses about 1 in 4 squares. |
| `biome` | Optional. Only spawn in this biome. |
| `yOffset` | Optional. Raise (positive) or sink (negative) the structure, e.g. `-3` to bury a foundation. |
| `since` | Optional. For a structure added to a world that is already in use. See [Adding structures to an existing world](#adding-structures-to-an-existing-world). |

A multi-part structure only generates on the surface, and needs `spacing` of at least 4 × its reach so neighbouring ones can't overlap. Its reach is its **Max radius**, plus the **Skirt** taper if the skirt is on. The planet type refuses to load otherwise, and the error tells you the spacing it needs.

### Adding structures to an existing world

A planet only saves the chunks players have changed. Everything else is rebuilt from the planet file each time it loads, so a structure you add later would also appear in places players have already walked through.

To stop that, give the new feature `since="1"`. It then only spawns where the planet had not been generated before you added it, and never next to anything a player has built or dug. The next time you add structures to the same planet file, use `since="2"`, and so on: always one higher than the highest `since` already in the file.

`since` must be a whole number. It works on multi-part structures, and on single structures that have a `clearRadius`. On anything else the planet type refuses to load.

Add structures this way, but don't change the terrain itself in your copy (the `Variables`, `Palette`, `Noise`, `Shape`, `Caves`, `Biomes`, `Surface` and `Minerals` blocks) once players have built on that planet type. The unchanged chunks would be rebuilt in the new shape and no longer line up with what players built. The server log warns at startup when this has happened.

## Testing in game

Run the admin command `/place_structure` with no name to list every structure you can place. Then run `/place_structure <name>` with a name from that list, e.g. `/place_structure contest/ruin`. Use the path without `.smd3`, including any folder. Press **Tab** to complete the name, like other commands. A multi-part structure name places one random layout of it; run the command again for another. You can also place a single piece, e.g. `/place_structure contest/desert_town/plaza`.

The structure loads into paste mode. Use the build action to place it, and it is placed **the way the planet would generate it**:

- A single structure drops onto the ground under where you put it.
- A multi-part layout settles onto the terrain, with its stairs and skirt.
- Terrain Placeholders become the ground block that is there.
- Air Placeholders and the empty/not-empty placement rules apply.
- Joints get what the **Joints** setting puts there, and spawn points and loot boxes get their NPCs and loot.
- Trees with any block inside a piece's space (or just above it) are cut down whole, trunk and canopy. A tree trunk rooted in the ground is filled back with ground, so no pit is left. When a planet generates a multi-part structure, it keeps trees off the site in the first place.

The paste preview still shows the layout as authored, so the result can sit a little higher or lower than the preview.

To check or edit the structure itself, add `true` after the name, e.g. `/place_structure contest/ruin true`. It is then stamped exactly as authored, with every special block still visible. To change it, edit it there, copy and save it as a template again, and import it again under the same name.

## Troubleshooting

| Problem | Fix |
| -- | -- |
| The structure never spawns | The line must be inside `<Step name="SURFACE_SCATTER">`, not directly under `<Features>`. Also check that the file is in `customPlanetConfig/planets/` and that the `type` matches the Workshop name. |
| A structure with `since` doesn't spawn near a base or in explored areas | That is what `since` does. Look on a part of the planet nobody has visited, or on a new planet. |
| The game hangs or the planet is full of the structure underground | The line is in the `UNDERGROUND_ORES` step. Move it to `SURFACE_SCATTER`. |
| `/place_structure` says there's no structure with that name | Run `/place_structure` on its own to list the names. Include the folder, and leave off `.smd3`. |
| The log says `unknown structure type` | The feature's `type` doesn't match any structure, so it's skipped. Use the name exactly as the Workshop lists it, including the folder, e.g. `type="City/City spawning platform core"`. For a multi-part structure, use its folder name. **Copy planet feature** gets it right for you. |
| Parts of the structure are missing in game | It is bigger than 65 × 33 × 65. Make it smaller, or split it into a multi-part structure. |
| Nothing spawns at a spawn point | The group has no **Type** set in the Workshop, or you saved the template before setting the block's group. |
| A multi-part structure is only its start piece | The start piece has no joints, or no piece in use has a joint with the same tag. Check the tag report below the pieces table. |
| Pieces don't attach to a joint, or attach off to one side | The joint faces the wrong way. It must face straight out of its piece. See [Which way joints face](#which-way-joints-face). |
| Pieces don't stack above or below each other | The upper piece's joint must face down, the lower piece's must face up, and their tags must match. See [Stacking pieces](#stacking-pieces). |
| A room never appears | If it's large and marked **Terminator**, turn that off. See [Rooms and dead ends](#rooms-and-dead-ends). Otherwise, check that the pieces it should attach to have a joint at every opening. |
| Too many of one piece | Set its **Max**. |
| Streets end in open air | Add a **Terminator** piece (a street end) with the street's tag. |
| The planet type fails to load after adding a multi-part structure | Raise `spacing` to at least 4 × **Max radius** (plus the **Skirt** taper). The error message gives the number. |
| Floating or buried structures | Use `yOffset` on the feature, and Terrain Placeholder for foundations. |
| Pieces of a multi-part structure float over slopes | Set **Settle** to **lowest**, or turn on **Skirt**. See [Gaps under pieces](#gaps-under-pieces). |
| Raised pieces (walkways, platforms) are sunk to their deck | Put a Terrain Placeholder at the bottom of the columns under their joints and middle, level with the pillar feet. See [Gaps under pieces](#gaps-under-pieces). |
| Ramped streets have ledges | Set **Stairs** to **wedge** or **slab**. The floor's block needs a wedge or slab version. |
| A buried structure is full of stone inside | Turn on **Clear area** for it on the Structure page, or fill its rooms with Air Placeholder. |
| Streets stop at hills | The slope is steeper than **Max step** allows. Add a stairs or ramp piece, or raise **Max step**. |
