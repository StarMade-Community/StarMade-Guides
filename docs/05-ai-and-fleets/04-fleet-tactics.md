# Fleet Tactics

Fleet orders (Move, Attack, Defend...) work sector by sector. Tactics are for the fight itself: from the map you can tell individual ships where to be, whom to hit, and when to run.

## The Fleet Wheel

1. Open the map and zoom into the sector.
2. Select your ships: click one, `Shift`+click to add more.
3. Point at a target if the tactic needs one, then **hold `Tab`** (Radial Menu). Releasing the key gives the order under the cursor.

```svg
<svg width="640" height="390" viewBox="0 0 640 390" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="1" y="1" width="638" height="388" rx="12" fill="#121821" stroke="#2c3b50" stroke-width="2"/>
  <path d="M273.6 47.3 A150 150 0 0 1 366.4 47.3 L334.2 146.3 A46 46 0 0 0 305.8 146.3 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="320.0" y="85.0" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Hold Position</text>
  <text x="320.0" y="99.0" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">& Fire</text>
  <path d="M366.4 47.3 A150 150 0 0 1 441.4 101.8 L357.2 163.0 A46 46 0 0 0 334.2 146.3 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="380.0" y="111.5" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Starburst</text>
  <path d="M441.4 101.8 A150 150 0 0 1 470.0 190.0 L366.0 190.0 A46 46 0 0 0 357.2 163.0 Z" fill="#2b2a1a" stroke="#e0b057" stroke-width="1.5"/>
  <text x="417.0" y="155.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Encircle</text>
  <text x="417.0" y="169.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Target</text>
  <path d="M470.0 190.0 A150 150 0 0 1 441.4 278.2 L357.2 217.0 A46 46 0 0 0 366.0 190.0 Z" fill="#2b2a1a" stroke="#e0b057" stroke-width="1.5"/>
  <text x="417.0" y="218.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Regroup</text>
  <text x="417.0" y="232.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">on Me</text>
  <path d="M441.4 278.2 A150 150 0 0 1 366.4 332.7 L334.2 233.7 A46 46 0 0 0 357.2 217.0 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="380.0" y="276.5" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Stealth</text>
  <path d="M366.4 332.7 A150 150 0 0 1 273.6 332.7 L305.8 233.7 A46 46 0 0 0 334.2 233.7 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="320.0" y="282.0" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Break</text>
  <text x="320.0" y="296.0" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Stealth &</text>
  <text x="320.0" y="310.0" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Engage</text>
  <path d="M273.6 332.7 A150 150 0 0 1 198.6 278.2 L282.8 217.0 A46 46 0 0 0 305.8 233.7 Z" fill="#2b2a1a" stroke="#e0b057" stroke-width="1.5"/>
  <text x="260.0" y="269.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Escort &</text>
  <text x="260.0" y="283.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Defend</text>
  <path d="M198.6 278.2 A150 150 0 0 1 170.0 190.0 L274.0 190.0 A46 46 0 0 0 282.8 217.0 Z" fill="#2b2a1a" stroke="#e0b057" stroke-width="1.5"/>
  <text x="223.0" y="218.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Attack</text>
  <text x="223.0" y="232.5" text-anchor="middle" fill="#f0c873" font-size="11" font-weight="bold">Target</text>
  <path d="M170.0 190.0 A150 150 0 0 1 198.6 101.8 L282.8 163.0 A46 46 0 0 0 274.0 190.0 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="223.0" y="162.5" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Escape</text>
  <path d="M198.6 101.8 A150 150 0 0 1 273.6 47.3 L305.8 146.3 A46 46 0 0 0 282.8 163.0 Z" fill="#1d2b3d" stroke="#4fc3e8" stroke-width="1.5"/>
  <text x="260.0" y="104.5" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Clear</text>
  <text x="260.0" y="118.5" text-anchor="middle" fill="#7fdcf2" font-size="11" font-weight="bold">Orders</text>
  <circle cx="320" cy="190" r="42" fill="#121821" stroke="#8e9bac"/>
  <text x="320" y="188" text-anchor="middle" fill="#e8eef7" font-size="12" font-weight="bold">target</text><text x="320" y="202" text-anchor="middle" fill="#e8eef7" font-size="12" font-weight="bold">or "Fleet"</text>
  <text x="22" y="30" fill="#e8eef7" font-size="18" font-weight="bold">Fleet Wheel</text>
  <rect x="22" y="352" width="14" height="14" fill="#2b2a1a" stroke="#e0b057"/><text x="42" y="364" fill="#aab7c6" font-size="12">needs a target under the cursor (Regroup: you)</text>
  <rect x="400" y="352" width="14" height="14" fill="#1d2b3d" stroke="#4fc3e8"/><text x="420" y="364" fill="#aab7c6" font-size="12">works on any selection</text>
</svg>
```

The wheel's title is the target's name, or "Fleet" with no target. Tactics that need a target are grayed out without one.

You can order ships of your own fleets or of your faction that are undocked and that nobody is flying. Pilots of other ships in that fleet get a message: `Fleet order from <you> to <fleet>: <tactic>`.

| Tactic | What the ships do |
|--------|-------------------|
| **Hold Position & Fire** | Stop where they are and keep firing at anything in reach. This is not a cease-fire |
| **Starburst** | Scatter: each ship breaks straight out from the group's center, about 1000 m |
| **Encircle Target** | Surround the target on all sides at their weapon range (at least 300 m), and attack it |
| **Regroup on Me** | Gather around you and stay with you |
| **Stealth** | Cloak (ships that can) and hold position. Firing drops stealth |
| **Break Stealth & Engage** | Drop stealth and movement orders and fight; attack the target if one is picked |
| **Escort & Defend** | Stay with the target, 100–600 m from it, and fight anything that comes near |
| **Attack Target** | Attack the target until it is destroyed, whatever else is around |
| **Escape** | Run from the sector and jump out as soon as the jump drive is charged |
| **Clear Orders** | Drop these orders and go back to the fleet's order |

```svg
<svg width="640" height="230" viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect x="1" y="1" width="638" height="228" rx="12" fill="#121821" stroke="#2c3b50" stroke-width="2"/>
  <circle cx="100.0" cy="114.0" r="4" fill="#3a4a5e"/>
  <line x1="100.0" y1="114.0" x2="50.0" y2="84.0" stroke="#8e9bac" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="50.0" cy="84.0" r="6" fill="#7fdcf2"/>
  <circle cx="118.0" cy="110.0" r="4" fill="#3a4a5e"/>
  <line x1="118.0" y1="110.0" x2="153.7" y2="65.3" stroke="#8e9bac" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="153.7" cy="65.3" r="6" fill="#7fdcf2"/>
  <circle cx="122.0" cy="126.0" r="4" fill="#3a4a5e"/>
  <line x1="122.0" y1="126.0" x2="172.6" y2="151.3" stroke="#8e9bac" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="172.6" cy="151.3" r="6" fill="#7fdcf2"/>
  <circle cx="104.0" cy="132.0" r="4" fill="#3a4a5e"/>
  <line x1="104.0" y1="132.0" x2="78.7" y2="182.6" stroke="#8e9bac" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="78.7" cy="182.6" r="6" fill="#7fdcf2"/>
  <circle cx="96.0" cy="124.0" r="4" fill="#3a4a5e"/>
  <line x1="96.0" y1="124.0" x2="42.7" y2="139.2" stroke="#8e9bac" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="42.7" cy="139.2" r="6" fill="#7fdcf2"/>
  <text x="110" y="212" text-anchor="middle" fill="#e8eef7" font-size="14" font-weight="bold">Starburst</text>
  <circle cx="320" cy="120" r="68" fill="none" stroke="#e0b057" stroke-dasharray="5 4"/>
  <rect x="309" y="109" width="22" height="22" fill="#a33" rx="3"/>
  <circle cx="385.7" cy="137.6" r="6" fill="#7fdcf2"/>
  <circle cx="337.6" cy="185.7" r="6" fill="#7fdcf2"/>
  <circle cx="271.9" cy="168.1" r="6" fill="#7fdcf2"/>
  <circle cx="254.3" cy="102.4" r="6" fill="#7fdcf2"/>
  <circle cx="302.4" cy="54.3" r="6" fill="#7fdcf2"/>
  <circle cx="368.1" cy="71.9" r="6" fill="#7fdcf2"/>
  <text x="400" y="50" fill="#f0c873" font-size="11">weapon range</text>
  <text x="320" y="212" text-anchor="middle" fill="#e8eef7" font-size="14" font-weight="bold">Encircle Target</text>
  <circle cx="530" cy="120" r="44" fill="none" stroke="#5fd08a" stroke-dasharray="5 4"/>
  <polygon points="530,106 541,130 519,130" fill="#5fd08a"/>
  <circle cx="530.0" cy="76.0" r="6" fill="#7fdcf2"/>
  <circle cx="571.8" cy="106.4" r="6" fill="#7fdcf2"/>
  <circle cx="555.9" cy="155.6" r="6" fill="#7fdcf2"/>
  <circle cx="504.1" cy="155.6" r="6" fill="#7fdcf2"/>
  <circle cx="488.2" cy="106.4" r="6" fill="#7fdcf2"/>
  <text x="530" y="150" text-anchor="middle" fill="#86e6a8" font-size="11">you</text>
  <text x="530" y="212" text-anchor="middle" fill="#e8eef7" font-size="14" font-weight="bold">Regroup on Me</text>
  <text x="320" y="28" text-anchor="middle" fill="#aab7c6" font-size="13">Seen from above. Ships spread over a sphere, each taking the free spot nearest it.</text>
</svg>
```

## Holding a Point

**Move...** in the map's ship options places a hold point by hand:

- Click to place it (it snaps to entities), hold `Shift` to raise or lower it, hold `Ctrl` to queue more points (up to 16), `Esc` to cancel.
- Points must be in the ship's own sector or the one next to it.

A held ship stops within 10 m of its point. While it has a target it still fights, moving freely within about 150 m of the point (more for big ships) before it is pulled back. A ship that has to retreat (see [Stance](../02-ships/10-ship-ai.md#the-ai-panel)) leaves its point.

The hold stays until you **Release Hold** (which keeps any Attack order), **Clear Orders**, give a new hold or follow order, or the ship it follows is gone.

## Escape

Escape sends the ship away from known threats (a random direction if there are none). It flies toward the next sector that way, charges its jump drive, and jumps its full range in that direction, never into a star. It's done once the ship is 2 sectors away; a ship without a jump drive is done on reaching the next sector.

## Tactics from the Fleet Panel

The fleet's **Order** dialog in the Fleet Panel (`K`) has a **Tactic: ...** tile for each tactic that needs no target. It applies to fleet ships loaded near you.

The Fleet Panel also has switches for what the ships may do on their own. Your own orders always apply.

| Button | When on |
|--------|---------|
| **Auto Stealth: on/off** | Ships may cloak and jam on their own |
| **Auto Escape: on/off** | Ships may jump away on their own when retreating |
| **Auto Encircle: on/off** | Three or more ships on one target spread out around it |
| **Auto Regroup: on/off** | Scattered ships (1500 m or more away) form up on the flagship when no enemy is near |
| **Targeting: combined / separate** | Combined: the whole fleet attacks the flagship's target. Separate: each ship picks its own |

How well ships use stealth, escape and the rest on their own depends on the [AI's skill](../02-ships/10-ship-ai.md#ai-difficulty).
