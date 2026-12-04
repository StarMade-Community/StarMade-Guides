# Terrain Structures

Terrain structures are builds that generate on planets by themselves: ruins, outposts, wells, whole towns. You build one in creative mode like anything else, save it as a template, and turn it into a structure with the **Structure Workshop** (main menu → **Tools and Mods** → **Structure Workshop**).

There are two kinds:

- **Structures**: one build, placed as-is. A ruin, a tower, a crashed ship.
- **Multi-part structures**: a set of pieces (a plaza, streets, houses, dead ends) that snap together into a different layout every time. Use these for towns and bases.

## Quick start

1. In creative mode, build your structure on a flat area of a planet.
2. Open the [build tools](../01-building/00-advanced-building.md#copy--paste), click **Copy** and drag a box around the build, then click **Save** and give the template a name. It is saved as a `.smtpl` file in your `templates` folder.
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
| **Module Joint** | Isn't placed. Marks where pieces of a multi-part structure connect. Each joint has a **connector tag** (0–31). |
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

- Put a Module Joint **on the outer edge of the piece**, facing **outwards**, where another piece should attach.
- When two pieces connect, their two joints end up in the **same block**, facing opposite ways. So the pieces overlap by that one block row at the seam.
- Joints are never placed in the world; that block stays empty. Put joints where an opening belongs anyway: in a doorway, or one block above a road surface.
- Joints should face sideways. Pieces are only ever turned around the vertical axis, never tipped over. An up-facing joint can still connect to a down-facing one, for stacking.
- Use tags to say what goes where. For example: tag `1` on street ends, so streets connect to streets, and tag `2` on the sides of streets and on house doors, so houses line the streets.

### Settings

| Setting | Meaning |
| -- | -- |
| **Starts from** | The piece every layout grows from, e.g. the town plaza. It only appears once, unless you also tick **Use** for it. |
| **Max modules** | Stop growing after this many pieces. |
| **Max depth** | Stop growing this many connections away from the start piece. |
| **Max radius** | No piece reaches further than this many blocks from the start (16–256). |
| **Max step** | How far a piece that follows the ground may step up or down from the piece it joins (0–16, default 1). |

For each piece:

| Column | Meaning |
| -- | -- |
| **Use** | Whether the piece can be picked at all. |
| **Weight** | How often it gets picked compared to other pieces that fit the same joint. A street with weight 10 is picked twice as often as a house with weight 5. |
| **Terminator** | Only used to close off joints that are left open when growth stops, like a street end or a wall. Terminators are never used to keep growing. |
| **Follows ground** | The piece stays flat but settles onto the terrain under it, stepping up or down by at most **Max step** from the piece it joins. Turn it on for streets, paths and walls, and leave it off for buildings. A building attached to a street sits at the street's height where they join. |
| **Joint tags** | The tags this piece's joints use. |

#### Slopes and stairs

A flat street only fits where the ground under its joints and its middle is within about **Max step** of where it would sit. On a steeper slope it is refused, and the street ends there. To let streets climb hills, add **stairs** or a **ramp**: a piece with **Follows ground** on whose two street joints sit at different heights, with its floor rising between them. It is checked against the ground the same way, so it only gets used where the slope matches it, in either direction. Give it a lower weight than plain streets so it shows up only where it's needed.

Below the table, the Workshop checks your tags. If a joint's tag has no piece in use that fits it, that joint will always stay open, and the check tells you which pieces have it.

### Test generate

**Test generate** saves your settings, grows one layout on flat ground and shows it in the preview. Click it again for a different layout. In the real game, each spot on a planet gets its own layout, and pieces that follow the ground settle onto the terrain.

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

A multi-part structure only generates on the surface, and needs `spacing` of at least 4 × its **Max radius** so neighbouring ones can't overlap. The planet type refuses to load otherwise, and the error tells you the spacing it needs.

## Testing in game

Run the admin command `/place_structure` with no name to list every structure you can place. Then run `/place_structure <name>` with a name from that list, e.g. `/place_structure contest/ruin`. Use the path without `.smd3`, including any folder. Press **Tab** to complete the name, like other commands. A multi-part structure can't be placed whole: place its pieces one at a time, e.g. `/place_structure contest/desert_town/plaza`. It loads the structure into paste mode with all of its special blocks still visible, so you can place it and check it. To change it, edit it there, copy and save it as a template again, and import it again under the same name.

## Troubleshooting

| Problem | Fix |
| -- | -- |
| The structure never spawns | The line must be inside `<Step name="SURFACE_SCATTER">`, not directly under `<Features>`. Also check that the file is in `customPlanetConfig/planets/` and that the `type` matches the Workshop name. |
| The game hangs or the planet is full of the structure underground | The line is in the `UNDERGROUND_ORES` step. Move it to `SURFACE_SCATTER`. |
| `/place_structure` says there's no structure with that name | Run `/place_structure` on its own to list the names. Include the folder, and leave off `.smd3`. |
| The log says `unknown structure type` | The feature's `type` doesn't match any structure, so it's skipped. Use the name exactly as the Workshop lists it, including the folder, e.g. `type="City/City spawning platform core"`. For a multi-part structure, use its folder name. **Copy planet feature** gets it right for you. |
| Parts of the structure are missing in game | It is bigger than 65 × 33 × 65. Make it smaller, or split it into a multi-part structure. |
| Nothing spawns at a spawn point | The group has no **Type** set in the Workshop, or you saved the template before setting the block's group. |
| A multi-part structure is only its start piece | The start piece has no joints, or no piece in use has a joint with the same tag. Check the tag report below the pieces table. |
| Streets end in open air | Add a **Terminator** piece (a street end) with the street's tag. |
| The planet type fails to load after adding a multi-part structure | Raise `spacing` to at least 4 × **Max radius**. The error message gives the number. |
| Floating or buried structures | Use `yOffset` on the feature, and Terrain Placeholder for foundations. |
| A buried structure is full of stone inside | Turn on **Clear area** for it on the Structure page, or fill its rooms with Air Placeholder. |
| Streets stop at hills | The slope is steeper than **Max step** allows. Add a stairs or ramp piece, or raise **Max step**. |
