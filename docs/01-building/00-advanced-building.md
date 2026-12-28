# Advanced Building

Build mode has a radial menu of shape tools for placing blocks in geometric patterns, and an **advanced build mode** panel full of power tools. Together they dramatically speed up construction of large ships and stations.

## Advanced Build Mode

You must be in **Build Mode** (inside a ship core or build block). Hold `Left Ctrl` to enter advanced build mode; the tool panel appears on the right side of the screen. **Tap `Left Ctrl` twice** to make it stick, and tap it again to leave.

In advanced build mode:

- You aim with the **mouse cursor** instead of the center of the screen.
- The mouse wheel **rotates** the selected block.
- The **build size** sliders apply, so one click can place or remove a whole area of blocks.
- The middle mouse button puts the block you are pointing at on your hotbar.

> **Speed tip:** Hold `Left Shift` in build mode to move much faster — essential for working on large structures.

## Build Tools Radial Menu

Press the **backtick key** (`` ` ``) in Build Mode to open the radial menu of build tools: **Single**, **Line**, **Box**, **Curve**, **Circle**, **Cylinder**, **Ellipsoid**, **Polygon**, **Loft**, **Surface** and **Paint**. Pick one from the ring, then click in the world to use it.

How clicks work for every shape tool:

- Normally each click lands on a point **5 blocks in front of your camera**, so you can build out into empty space. Hold `Left Ctrl` to click exactly on the block face under your cursor instead.
- **Left-click** starts a shape that places blocks; **right-click** starts one that removes them. The first click decides which. Removing needs you to click on actual blocks.
- A live preview shows the shape: yellow to place, red to remove.
- Press `Escape` to cancel a shape you have started.
- A finished shape is one undo step (`Ctrl+Z`).
- Shapes use your symmetry planes, remove filter, build size and Block Mixer, and you need enough blocks in your inventory.
- Hidden parts of the preview show as faded outlines, so you can see the whole shape through other blocks.

The **center button** of the radial menu toggles **Hollow Mode**: Box, Circle, Cylinder, Ellipsoid and Polygon are then built as empty shells or outlines instead of solid fills.

### Single

The default mode. Place or remove one block (or one build-size area) per click.

### Line

Draw a straight line of blocks.

1. Click to set the **start point**.
2. Click again to set the **end point**. The line is placed.

- **`Left Ctrl` + mouse wheel** cycles axis restriction: Auto, XY plane, XZ plane, YZ plane.
- **Hold `Left Shift`** to snap to straight lines and 45° diagonals.

### Box

Fill a rectangular volume with blocks.

1. Click to set the **first corner**.
2. Click to set the **opposite corner**. The box is placed.

Hollow mode builds only the six walls.

### Curve

Draw a smooth curve.

1. Click to set the **start point**.
2. Click to set the **end point**.
3. Click to set the **control point**. The curve bends toward it (it doesn't pass through it).

- **`Left Ctrl` + mouse wheel** cycles axis restriction.
- **Hold `Left Shift`** to snap angles.

### Circle

Place a flat circle of blocks.

1. Click to set the **center**.
2. Click to set the **radius**.

- **`Left Ctrl` + mouse wheel** cycles the plane: Auto (facing you), XY, XZ, YZ.
- **Hold `Left Shift`** to snap the radius to 90° steps.
- Hollow mode builds a ring instead of a disc.

### Cylinder

Build a cylinder.

1. Click to set the **base center**.
2. Click to set the **radius**.
3. Click to set the **height**.

- While setting the radius, **`Left Ctrl` + mouse wheel** cycles the plane and **`Left Shift`** snaps it.
- Hollow mode builds an open tube with no ends.

### Ellipsoid

Build a sphere or egg shape that fits inside a box.

1. Click to set the **first corner** of the box.
2. Click to set the **opposite corner**. The ellipsoid is placed.

Hollow mode builds a shell one block thick.

### Polygon

Build a flat shape with 3 to 8 corners.

1. Before you start, **`Left Ctrl` + mouse wheel** sets how many corners it has (3 by default).
2. Click to place each corner. The shape is placed as soon as you place the last one.

Hollow mode builds only the outline.

### Loft

Build a curved surface between two edges, like a hull panel or a wing.

1. Draw the **first edge** the same way as a Curve: click the start point, the end point, then the control point.
2. Draw the **second edge** the same way. The surface between the two edges is placed.

### Surface

Build a smooth, curved surface stretched over an outline.

1. Set how many points the outline has (3 to 12) with the mouse wheel or the **Points** setting in the Build Tools panel.
2. Click to place each **outline point**. The outline closes when you place the last one.
3. Click to add up to 12 **shape points**. Each one lifts or pushes the surface so it passes through that point.
4. **Right-click** to build the surface.

A point too close to another one, or in line with the outline, is refused. Loft and Surface shapes are limited in size by the server (`MAX_SURFACE_BUILD_CELLS`, 10,000 by default).

### Paint

Paint decals (stencils) onto block faces. See [Paint & Decals](#paint--decals) below.

### Slab Smoothing

Line, Curve, Polygon, Loft and Surface can smooth their jagged, stair-stepped edges with slabs, for blocks that have slab shapes. Turn on **Slabs** in the Build Tools panel, then choose the **slab step**: whole blocks, halves or quarters. The tool picks which side of the shape to smooth automatically (**Auto side**); turn the build arrow to pick the side yourself.

> The axis, plane and corner settings reset to their defaults after each shape.

## Tool Panel

### Build Tools

Settings for the shape tools:

- **Tool:** the shape tool you are using.
- **Hollow:** build only the shell of shapes.
- **Fill gaps:** fill in where the blocks of a Line or Curve would only touch at an edge or corner.
- **Slabs:** slab smoothing on or off, the slab step, and **Auto side** (see [Slab Smoothing](#slab-smoothing)).
- **Plane lock:** keep the shape on one plane.
- **Points:** how many corners a Polygon or outline points a Surface has.

### General

- **Orientation:** shows which way the selected block will face. Click it to pick a shape; the mouse wheel rotates the block.
- **Undo / Redo:** also `Ctrl+Z` / `Ctrl+Y`.

### Build Size

Three sliders (X, Y, Z) grow the area you place or remove with a single click. Scroll on a number to change it; right-click to reset it. The server sets the maximum (`PLAYER_MAX_BUILD_AREA` in `server.cfg`, 100 by default).

### Symmetry

Click **XY**, **XZ** or **YZ**, then click a block to put a symmetry plane there. Placing or removing a block on one side does the same on the other side. Use all three planes to build in eight places at once. **Unset** removes a plane. Symmetry also applies to the Fill tool, Cut Mode and Paint.

- **ODD** puts the plane through the middle of a block instead of between blocks — use it for ships with an odd width.
- **Mirror cubic blocks** / **Mirror non-cubic blocks** (both on by default) turn blocks on the other side so they mirror the ones you place, for example wedges and weapon outputs facing outward on both sides.

### Selection

- **Copy Brush:** click **\*PICK AREA\***, then click the two corners of the area to copy.
- **Cut Mode:** with this on, copying an area also removes those blocks and puts them in your inventory, like a cut. Undo puts them back.
- **Paste:** shows the copy as a preview; click to place it. You need the blocks in your inventory. While pasting:
  - Mouse wheel rotates the copy (hold `Left Shift` for the X axis, `Left Ctrl` for the Z axis).
  - `Left Alt` + arrow keys / `Page Up` / `Page Down` nudge it one block (add `Left Shift` for 10).
- Links between blocks (C/V) are kept when both ends are inside the copied area.
- **Templates:** save a copy under a name with tags, and load it later in any build. Search by name or tag, and use **Edit Template** to rename it, change its tags or delete it. **Browse** opens the template browser, which shows each template as a card with a preview, its size and block count.
- **Remove/Replace:** pick a block type (from the list or **Pick with camera**). Right-click then only removes that type of block. Tick **Only replace** to swap those blocks for your selected block instead. This is invaluable for **refitting ships**.
- **Replace list:** swap several block types at once. Add the blocks to swap, pick what each one becomes, then switch the list on; removing blocks now swaps the listed types for their targets. **Include shapes** makes slabs, wedges and other shapes follow their block. A block listed twice gets one of its targets at random.
- **Highlight Selected in Entity:** shows every block of the chosen type in the structure.

### Hotbar

Save your hotbar as a named **layout** and load it again later.

### Color Finder

Find a block by color: enter a hex color, pick a random one, use the eyedropper to pick a color off the screen, or adjust saturation and brightness, then **COPY TO HOTBAR**.

### Block Mixer

Choose up to 10 blocks. With the mixer on, each block you place is picked at random from them — great for weathered or patterned hulls. **SET FROM HOTBAR** fills it from your hotbar. The mixer also works with the shape tools.

### Fill Tool

Click **Place Fill Origin** and click a spot, then press **Fill** to flood the connected space (or the connected blocks of one type) with your selected block. The slider sets how many blocks each press adds.

### Paint & Decals

The **Paint** tool paints stencil decals onto block faces. Pick a shape in the **Paint stencils** panel: basic shapes, lines and curves, tiling patterns, insignia, and letters and numbers. Then click two corners on a block face to paint it (up to 16 by 16 faces). Right-click drops a shape you have started.

Each stencil has:

- **Stencil Color:** pick a color, or use the eyedropper to pick one off the screen.
- **Relief:** Flat, Raised or Recessed.
- **Tile:** repeat the shape along the drawn area instead of stretching it, with a tile size.
- **Snap:** snap corners to a whole face or a fraction of one.
- **Rotation:** turn the shape in 15-degree steps.
- **Cut out:** erase the shapes drawn before it instead of painting.

Shapes that touch merge into one design. **Copy** a stencil by clicking it, then click to paste it (`Page Up`/`Page Down` turns it, `Shift` mirrors it). Copied stencils can be saved by name and loaded later. Painting can be undone and follows your symmetry planes, and it works on slabs, wedges and other shapes too.

<!-- if guilds -->
Some guild decals are locked until you buy them from their guild.
<!-- endif -->

### Build Helpers

Shows a guide shape in the world (**line**, **circle**, **ellipsoid** or **torus**) to build along. Tick **Restrict Building to Helper** to only place blocks inside it.

### Docking

**Create Docking** builds a new docked entity in two clicks: pick the rail, then pick where its core goes and which way it faces. See [Docking & Turrets](02-docking-and-turrets.md).

### Display

Toggles that help while building:

- **Buildlight:** a flashlight for building in dark areas (also `P`).
- **Lighten up blocks:** removes shadows so dark interiors are fully lit. Turn it off now and then to see how your ship really looks.
- Structure info, extra block info, reactor convex hull, and center of mass indicators.
