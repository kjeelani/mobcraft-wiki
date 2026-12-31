# The Flower Fields

A farming spot in the [Zombie Kingdom](#zombie-kingdom), and the first one designed in full. From [Chat 3](#sources), messages 31 and 32.

## The place

- [kaif] Dangerous mutated plants grow here. They can take control of zombies, or grow bodies of their own.
- [kaif] People still come, because the plants are valuable. Rare ones especially have parts worth harvesting.
- [kaif] 2 hours from the Zombie Kingdom's plaza.

## How a farming spot works

- [kaif] **3 encounters, then it's spent.** Each one costs 3 hours. The first two are easy, the third is hard.
- [kaif] **Each spot has a pool of 4 easy and 2 hard encounters.** You don't get the same one twice.
- [kaif] **After you beat the hard one,** the spot is closed for 24 hours.
- [kaif] A quest can bring you here outside these rules.
- [kaif] Each spot can call this its own thing. [bot] Here: **Harvest.** You go in to cut the plants, and they fight back.

## Grid

[kaif] For our own use. It may not be shown in the game. Each side has rows A, B and C, and columns 1 to 3. Column 1 is the front.

## What lives here

| Passive | Who has it | Does |
|---|---|---|
| **Starvation I** | [kaif] Every zombie | Every physical hit it lands takes 3 stamina from the target, each hit of a multi-hit counted. Killing it with a physical blow does the same to whoever struck it |
| **Starvation II** | [kaif] Stronger zombies, like the Brute | [bot] Presumably 6 stamina. Not confirmed |
| **Chlorophyll** | [kaif] Every plant | Heals 2 HP every turn |
| **Swarm** [bot] name | [kaif] Bees | When a bee dies, every other bee gains 1 strength |
| **Minion** | [kaif] Vines | Dies when its master dies |

- [kaif] Every species has passives like these. Stronger creatures can have their own, or carry relics you can loot.
- [kaif] Infested zombies have both Starvation I and Chlorophyll.

## Easy: Infested Zombies

[kaif] Three zombies in an L. Two in front, one behind one of them, in any of 4 layouts.

| | Infested Zombie Brawler (×2, front) | Infested Zombie Lobber (back) |
|---|---|---|
| HP | [kaif] 30 | [kaif] 20 |
| Stamina | [kaif] 40 | [kaif] 40 |
| Cycle | [kaif] Tackle → Leech → Photosynthesize, starting at a random step | [kaif] Spore Lob → Photosynthesize |
| Passives | [kaif] Starvation I, Chlorophyll | [kaif] Starvation I, Chlorophyll |

- [kaif] **Tackle.** 8 damage. 10 stamina.
- [kaif] **Leech.** 4 damage. Heals by the damage that got past block. 10 stamina.
- [kaif] **Photosynthesize.** +2 strength, heal 6, +10 stamina. Costs nothing. Used whenever they can't afford another move.
- [kaif] **Spore Lob.** 6 damage. If it isn't fully blocked, 3 Poison I for 2 turns. 10 stamina. Aims at the furthest unit in its own row. If that row is empty, the closest unit in another row.
- [kaif] **Strength** adds to every hit.

## Easy: Burrowed Flesheater

[kaif] A vine on each corner (A1, C1, A3, C3) and the Flesheater, burrowed, in the middle at B2.

| | Flesheater | Vine (×4) |
|---|---|---|
| HP | [kaif] 20 | [kaif] 6 |
| Block | [kaif] 25. Doesn't fade at the end of a turn | |
| Stamina | [kaif] 100, shared with the vines | [kaif] 25 max each |

**Vines.** [kaif] What they do depends on where they stand. Front vines always act first. Every attack costs 10 stamina from the shared pool.

- [kaif] **Front: Vine Crush.** 8 damage to every space in its own row.
- [kaif] **Back: Disarm.** 4 damage and Vulnerable for 1 turn. Aims at its own row first, then the closest row.
- [kaif] **Back: Vine Whip.** 8 damage to every space in your front column.
- [kaif] Back vines alternate Disarm and Vine Whip.

**Flesheater, burrowed.** [kaif] Alternates two moves:

- **Sprout** [bot] name. Two new vines, on opposite sides of the grid if there's room, otherwise in 2 random spaces.
- **Recycle.** Kills 2 of its vines. Gains 50 max stamina, and fills it.

**Flesheater, unburrowed.** [kaif] When its 25 block is gone. It can't burrow again.

- **Feed.** 50 stamina. 30 damage, and heals to full. If it can't afford Feed, it goes back to Sprout and Recycle until it can.
- [kaif] Breaking the block when you can't finish it off can cost you a lot of damage.
- [kaif] If it dies, the vines die too.
- [kaif] If it's too easy, the stamina could be tuned so Feed comes after 3 turns.

## Hard: Nectar Collectors

[kaif] A Zombie Brute filling 2×2 (A1 to B2), with two Beekeepers behind it (A3 and B3). Bees fill the empty row.

| | Zombie Brute | Beekeeper (×2) | Bee |
|---|---|---|---|
| HP | [kaif] 80 | [kaif] 15 | [kaif] 4 |
| Stamina | [kaif] 100. 10 a move | [kaif] None | [kaif] 40. 10 a move |
| Passives | [kaif] Starvation II | | [kaif] Flies: hits any space. Weak soul. Swarm |

**Brute.** [kaif] Wind Up → Wind Up → Massive Smash → Wind Up → Bonking, then repeat.

- **Wind Up.** +75% on its next attack. Adds up: two Wind Ups give +150%.
- **Massive Smash.** 14 damage to the 2×2 of spaces in front of it. 35 after two Wind Ups.
- **Bonking.** 5 damage 3 times, to one front-line unit. 8 each after a Wind Up.
- **Persist.** Only when it's out of stamina. [bot] Presumably +20 stamina, like Concentrate without Dexterity.

**Beekeepers.** [kaif] Spawn a bee, spawn a bee, then Honeycomb Ritual. If there's no room for a bee, Honeycomb Ritual.

- **Honeycomb Ritual.** Every bee gets +2 strength and +20 stamina.
- [kaif] A new bee acts on the next turn.

**Bees.** [kaif] Each starts at a random step of Headbutt → Vicious Sting → Empowering Sting. A bee out of stamina does nothing until it gets honey.

- **Headbutt.** 3 damage.
- **Vicious Sting.** 3 damage twice, and Weak I for 1 turn. The bee dies.
- **Empowering Sting.** 3 damage twice *to the Brute*, and the Brute gains 4 strength. The bee dies.
- [kaif] Bees aim at the front unit in their own row first, then the closest.

[kaif] **How to beat it.** Area damage, especially ranged. A soul-trapper recruit can make the bees harmless. If you can't kill the Beekeepers before the Brute scales, it gets hard.

## [bot] Still open

- [bot] Who do Tackle and Leech aim at? Straight ahead?
- [bot] Are the vines' 25 stamina each part of the shared pool, or separate?
- [bot] Who does Feed hit?
- [bot] What does each encounter pay: XP, gold, food, plant parts?
- [bot] The other 2 easy and 1 hard encounters.
- [bot] Soul for every enemy, so soul builds can be judged.
