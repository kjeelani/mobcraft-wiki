# MVP tickets

What we need to settle before building a playable Act 1 in JavaScript. From [Chat 3](#sources), messages 65 to 67.

## The goal

- [kaif] **Get the feel of the core loop:** pathing, feats, recruits and fighting, over one full Act 1.
- [kaif] **Graphics must not distract.** Flat, simple visuals and a few sprites to start. The eventual look is pixelated 2.5D, with more depth than Hollow Knight, and not too much like Minecraft.
- [kaif] **Layout and visual cues matter most.** For example, hovering over an enemy shows clearly which squares it will hit. Stamina, soul, time, attacks and selection all need thinking through. The fight and pathing demos on this wiki are hard to parse and clunky.
- [kaif] Keep Slay the Spire 1's snappiness in travelling and choosing. Samarth's [slay-the-mob](https://github.com/shastrysamarth/slay-the-mob) has animated movement worth learning from, though its Godot approach probably isn't the style.
- [kaif] **One run, stateless on refresh.**
- [kaif] **Character creator:** choose your skin. Each run you pick a class, which reskins you, as in Swords and Souls.
- [kaif] **Mark placeholder code** with the comment `type(game-design): Not being tested`, so it's clear what is core loop and what is filler.
- [kaif] **How we build it:** one orchestrating session makes an exhaustive plan, then sub-sessions each build one part in a fork, with commits and tests, then merge and push.

## Scope

[kaif] Agreed (message 66):

- [bot] Act 1 only: Gravemarket, the [Flower Fields](#flower-fields), the Cove of Chaos, and a trimmed Skeleton Republic plaza (a merchant, the curse NPC and the sorcerer fight).
- [bot] King Strongarm is the only boss. The Brawler is the only class.
- [bot] No desert, which matches the design: magic is meant to be out of the way.

## Decided

- Notices: the name, the board, random order within each row, the Zombie Kingdom's nine. [Notices](#events)
- Turns as in Slay the Spire, with the enemy timeline visible. 3×3 grid, up to 9 units. [Fights](#fights)
- Mana, soul, death with no revives, movement only by certain units.
- Rest and Dominion. [Loop per run](#run-loop), [Pathing](#pathing)
- Drop rules, gold per fight, prices, holding 4 consumables. [Merchants](#merchants)
- The Brawler's kit, level table, feat draws, no skip or reroll, the 32-card MVP pool. [Feats and gear](#feats)
- Every Flower Fields encounter and its numbers.

## Kaif to design

| # | Ticket | Notes |
|---|---|---|
| 1 | **King Strongarm** | Done: [King Strongarm](#strongarm). Max HP waits for simulation |
| 2 | **The three recruits** | Randy, Jack Sow, Nacreon: HP, bars, size, resistances, passive, 4 moves, gear slots, 2–3 archetypes with cards |
| 3 | **The 32 hero feats** | 5 class-agnostic, then 3 common, 3 rare, 2 epic and 1 legendary per archetype. 8 exist |
| 4 | **The Cove of Chaos** | 4 easy and 2 hard fights, including Nacreon's. The Exoskeleton cap. Which enemies flee |
| 5 | **Special fights** | The Bovemist, Captain Cyanrot's waves, the sorcerer, the Zombie Guards. The specials' unique epics |
| 6 | **Gear pools** | General and area pools by tier, about 15 pieces for the MVP |
| 7 | **Consumables** | Pool size and some designs per rarity, including food stamina |
| 8 | **Drop rates** | For each encounter |
| 9 | **Undefined statuses** | Frostbite, Starvation II |

## How we design recruits

[kaif] Agreed loop (message 71):

1. [kaif] Kaif gives each recruit's base kit and abilities, its archetypes, and a few example cards per archetype.
2. [kaif] Claude drafts **twice** the cards needed for each archetype and rarity. Kaif keeps the best half of each.

## Kaif to answer

| # | Question | [bot] Suggestion |
|---|---|---|
| 10 | Travel hours: farming spots 4, 4, and 3 between them. Plazas 10? Rolled per run in ranges? | See below |
| 11 | One rest cooldown for all plazas, or one per plaza? | One for all, because the Horse Horn makes plaza-hopping for rests easy |
| 12 | How many recruit draws in the MVP, with halved pools? | One per level, as a placeholder |
| 13 | The trade deal sends you to the desert, against the rule that no Zombie Kingdom notice does. Keep it as the exception? | |
| 14 | 4×4 grid, or 3 deep by 4 wide, later? | Keep 3×3 for the MVP, with grid size as a setting in code |

## Claude to make

| # | Ticket | Status |
|---|---|---|
| 15 | **UI layout and visual-cue spec**, as a wireframe for Kaif to react to | Made. Kaif is reviewing its 13 cue choices |
| 16 | **Technical plan and build order**, including a look at Samarth's repo | Made. Waiting on 4 decisions and 6 assumed rules |
| 17 | Placeholders: title screen, story text, win and lose screens, all marked as not being tested | After 16 |
| 18 | Blacksmith stock: one standard armour and one Zombie Kingdom armour, rolled each run | [bot] Suggested |

## [bot] Travel, thoughts on message 67

- **Farming spots at 4 hours from their plaza:** a Flower Fields trip becomes 8 hours of travel plus 9 of fighting, 17 in all. Two trips fill about half the act, which still fits 2–6 easy and 1–3 hard fights.
- **3 hours between the two spots** against 8 through the plaza makes chaining spots attractive. That's fine: you give up the plaza's rest and board to do it.
- **Plazas at 10:** a round trip to another nation is then 20 hours, over a quarter of the act. It also breaks the rule that waiting for a notice (6–9 hours) should take about as long as travelling. I'd use a range of 8–10, which averages 9.
- **Rolling travel per run is good:** it keeps each run fresh, and the map is the run's randomness. Two cautions:
  - Show every travel time on the map at the start, so the randomness feeds planning rather than luck.
  - If every route rolls independently, one run can get all the long ones. Instead, roll a total and share it out, so runs differ in shape but not in difficulty.
