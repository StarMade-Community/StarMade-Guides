# HUD & Interface

The HUD (Heads-Up Display) gives you live information about your character and ship at a glance.

## Astronaut HUD

On foot you see:

- **Crosshair** in the center of the screen.
- **Hotbar** at the bottom, with your **health bar** (green) just above it.
- **Radar** in the top-right corner, with your current **sector** coordinates below it. Use these when setting navigation waypoints.
- **Target panel** in the top-left corner while you have something selected (`F` selects what you are looking at).

On a planet, a location readout under the radar adds your position on the planet, altitude, biome, time of day and the current weather.

### Radar

In space, the radar draws your ship's horizontal plane as a disc. Contacts sit on stems that show how far above or below you they are. Contacts your sensors reach but that lie outside the current zoom are pinned to the rim. On a planet, the radar becomes a top-down **terrain map** that curves into a globe as you climb, with points of interest marked. The terrain map is built from the planet's landscape, so it doesn't show player builds.

The **Radar (minimap) scale** setting changes the radar's size. The same map, with zoom and pan controls, fills the top of the [Navigation panel](../03-world/00-navigation.md).

## Ship HUD

When you fly a ship, bars curve around the crosshair:

| Side | Bar | What it shows |
|------|-----|---------------|
| Left | Shield (yellow) | Shield charge |
| Left | Armor / Structure | Armor HP and structure HP |
| Right | Power (blue) | Reactor power: what you have against what your systems are drawing |
| Right | Speed (white) | Current speed |
| Right | Heat | Heat from cannon and beam fire. **Heat Sink** blocks soak it up; once they are full, those weapons can't fire until it cools. |

Buffs (green) and debuffs (red) from weapon effects show up near the center of the screen. The active effects list expands to show where each effect comes from and how strong it is. A flash on the crosshair tells you what you hit: blue for shields, white for blocks, red for a character.

## Hotbar

Ten slots mapped to keys **1–9** and **0**. The mouse wheel cycles slots (except in advanced build mode). On a slot with several block shapes, the wheel steps through those first. Holds:

- Items and blocks (astronaut mode)
- Weapons and systems (ship flight mode)
- Blocks to place (build mode)

## Panels & Menus

| Panel | Default Key | Description |
|-------|-------------|-------------|
| Inventory | `I` | Personal inventory and personal crafting |
| Guides | `F8` | These guides |
| Shop | `B` | Buy and sell, when you are near a shop |
| Navigation | `N` | Nearby objects, filters, and waypoints |
| Galaxy Map | `M` | Star systems, territory and routes |
| Catalog | `U` | Saved blueprints |
| Faction | `H` | Faction management |
| Fleets | `K` | Fleet management |
| Reactor | `Insert` (in a ship with a reactor) | Reactors, chambers and stability |
| Weapons | `G` (in ship) | Weapon groups and hotbar assignment |
| Structure | `Delete` (in ship) | Ship systems, docked entities |
| AI | `;` (in ship) | AI settings for the ship |
| Chat | `Enter` | Chat channels: general, your faction, and any you create or join. Pick **PRIVATE MESSAGE** on a channel member to start a private chat. |
| Player List | `F1` (hold) | Server info and online players |

Press `F2` to free the mouse cursor without opening a panel. All keys can be changed in the options.

## Options

The options are split into **General**, **Graphics**, **Sound** and **Controls** tabs (Controls has keyboard, gamepad and gesture bindings). Each tab has a button to reset it to defaults.

- **UI Scale** (General) makes the whole interface larger or smaller, from 50% to 200%.
- **Sound** has separate volumes for master, music, effects, interface sounds and in-game sounds.

## Music

Open the **MUSIC** player from the top bar to play, pause, stop, shuffle or loop tracks, and to browse them by tag. The game also picks music to fit what you are doing: combat (scaled to the size of the battle), exploring, building, planets, stations, shops, your home base, and nearby pirates or factions.

## Control Helpers

Hints for the controls you can use right now appear on screen and change with what you are doing (on foot, flying, or building). Press **/** (default) to show or hide the full help screen.
