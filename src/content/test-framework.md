# Testing the mechanics

What to decide, and in what order, so we can test the core mechanics. From [Chat 3](#sources). **Draft: nothing on this page is agreed yet.** No values here, only the questions each step has to answer.

## Where we are

- [kaif] **The Brawler's starting kit is done.** [Classes](#classes)
- [kaif] **3 of the Flower Fields' 6 encounters are done,** after a 25% pass on HP. [Flower Fields](#flower-fields)
- [kaif] **Drops work the same way everywhere.** [Drops and food](#run-loop)
- [kaif] **Design encounters, not single enemies.** Enemies are written inside the encounter they appear in.
- [kaif] **Next:** the last 3 Flower Fields encounters, the quest's special fight, the Gravemarket merchant, and how quests work.

## Kaif's proposed order

From chat 2, message 26.

1. [kaif] **B. One nation, in full.** Everything you can do in the Zombie Kingdom: its plaza, its quest pool, its farming spot, and every enemy you can fight there. Recruits that counter those enemies follow from that.
2. [kaif] **A. Two starting classes.** The Brawler and the Alchemist: starting abilities, moves, and skill trees. Not recruits yet. The hero's moveset and how it grows frame everything else.
3. [kaif] **C. The boss**, King Strongarm.
4. [kaif] **D. Recruits.**

## [bot] Recommended order

[bot] Keep Kaif's idea at the centre: **problems before answers.** Enemies and the boss are the questions. Classes, recruits, trees and gear are the answers. What I would change is in the table and the list under it.

| Step | Decide | Values? | Then you can test |
|---|---|---|---|
| **0** | [bot] What each test should answer, and the fight rules still open | A few ruler numbers | |
| **1** | [bot] The Zombie Kingdom roster: plaza, farming spot, quest pool, every enemy. As problems, with no numbers | No | |
| **2** | [bot] Brawler and Alchemist at level 1, and the *shape* of their trees | Yes, first real numbers | |
| **3** | [bot] Enemy numbers, measured against the two starting kits | Yes | **Test 1:** one fight. **Test 2:** one farming spot |
| **4** | [bot] King Strongarm | Yes | |
| **5** | [bot] Recruits, plus a thin desert stub for magic | Yes | |
| **6** | [bot] Fill the trees, a little gear, prices and rewards | Yes | **Test 3:** the whole act |

### [bot] Why change it

- [bot] **Rules come before content.** An enemy with 30 health means nothing until we know how hard a hit is and how long a fight should last. A short step 0 settles the units everything else is measured in.
- [bot] **The hero is the ruler.** Enemy numbers only make sense against what the hero can do on turn 1. So split B: decide *who* the enemies are first (step 1), and their numbers after the starting kits (step 3).
- [bot] **A skill tree is an answer too.** The Alchemist's tree is about buffing recruits, so its nodes can't be written before recruits exist. Decide each tree's shape early (step 2) and fill it late (step 6).
- [bot] **One nation can't test pathing.** Strongarm's answer is magic, and magic comes from the desert. With only the Zombie Kingdom, a test can check fights and farming, but not "is it worth leaving town?". Either add a thin desert stub in step 5, or agree the first tests are about fights only.
- [bot] **Test in rings.** One fight, then one farming spot, then one act. Each ring needs less content than the next, so you find broken rules before you've built a lot on top of them.

## [bot] What needs what

- [bot] Every template's fields need step 0's units: which bars exist, how resistance works, how big a hit is.
- [bot] Enemy numbers (3) need the starting kits (2).
- [bot] Starting kits (2) need the roster (1), so each class has something to be good and bad against.
- [bot] The boss (4) needs the zombie enemies (1 and 3): it summons zombies, so they come first.
- [bot] Recruits (5) need the enemies and the boss: each recruit answers something.
- [bot] Tree contents, gear and prices (6) need recruits (5).
- [bot] Rewards and time costs for the farming spot can wait until Test 3. Tests 1 and 2 don't need them.

## [bot] Step 0: test goals and fight rules

[bot] **What should each test answer?** For example:

- [bot] Test 1, one fight: are fixed moves and visible plans interesting turn after turn?
- [bot] Test 2, one farming spot: does attrition across three fights matter? Stamina, food, soul.
- [bot] Test 3, the act: is the time squeeze interesting?

[bot] **How do we test?** On paper, by extending the [fight sketch](#fights), or in Godot.

[bot] **Fight rules.** What's already settled, and what's still open:

| Rule | Settled | Still open |
|---|---|---|
| Bars | [kaif] Health, soul, stamina, mana | [bot] Does each unit have stamina *or* mana, not both? |
| Damage | [kaif] Physical, magic, soul | [bot] Is resistance a percentage, or a flat amount taken off? |
| Block | | [bot] How long does it last? Until the end of the enemy turn? |
| Reach | [kaif] Close hits the front unit in a lane. Ranged hits across | [bot] What do aimed hits do when the lane is empty? |
| Your play | [kaif] Each unit adds one move. Your play resolves, then theirs | [bot] Free order, or set by speed? |
| Their play | [kaif] Visible, and points at spaces | [bot] The whole play, or each enemy's next action? |
| Moves | [kaif] Up to 4 per unit, fixed, with cooldowns | [bot] How many does a unit start with? How are cooldowns counted? |
| Effects | [kaif] Poison, hunger | [bot] Which others? Weak, vulnerable, stun? |
| Food | [kaif] Eating uses your action in a fight | |

[bot] **Ruler numbers.** These four set the scale for everything else:

- [bot] Hero health at level 1.
- [bot] A normal hit, as a share of that health.
- [bot] How many turns an easy fight, a hard fight, an elite and a boss should last.
- [bot] How many fights a typical Act 1 has.

## [bot] Step 1: the Zombie Kingdom roster

[bot] No numbers yet. Each thing is a problem the player has to solve.

**[bot] Plaza**

- Rest: what it refills, and its time cost.
- Merchant: what kinds of thing it sells, and the one thing only it sells.
- Quest board: up to 3 shown from a pool of 9 [kaif].
- Hiring: can you hire recruits here, and which kinds?
- Anything else: a smith, a tavern for rumours?

**[bot] Farming spot**

- Name and what lives there.
- Time to get there, and per encounter [kaif].
- Easy, easy, then hard [kaif]: how many encounters in each pool.
- Its own rule, if any. Pirate Cove: up to 3 quick fights [kaif].
- Rewards: kinds only (XP, gold, food, a chance at gear).

**[bot] Quest**

- Name, and what kind: slay, elite, deliver, escort, story.
- Where it happens, and its time cost.
- Its fights, if any.
- Reward kind: recruit, gear, gold, XP, food.
- When it can appear: always, or after something.
- One line of story: how it ties to [generational guilt](#nine-regions).

**[kaif] Encounter.** Designed as a whole, the way Kaif wrote the Flower Fields.

- Name, and easy, hard or special.
- Which enemies, and where they stand. Some have several layouts.
- How to beat it, and which builds it rewards.

**[kaif] Enemy, inside an encounter**

- HP, block, stamina, and what each move costs.
- Species passives, like Starvation or Chlorophyll, and any of its own.
- Its cycle of moves, and whether it starts at a random step.
- What it does when it can't afford a move.
- Who each move aims at.
- Size on the grid: 1 space, 2 by 2, 3 by 1.
- [bot] Soul, and resistance to each damage type.

## [bot] Step 2: the starting kits

**[bot] Class**

- The fantasy, in one line.
- Starting bars: health, soul, stamina or mana.
- Starting moves, each with the move template below.
- Starting advantage: gold, an item, a passive [kaif].
- What it's weak at, on purpose.
- How it wants to spend XP: on itself, or on recruits [kaif].

**[bot] Move**

- Name and owner.
- Bar and cost.
- Reach: close, ranged, area, self, ally.
- Target: one space, a lane, a row, the whole side.
- Effect and its numbers.
- Cooldown.

**[bot] Tree shape, not contents**

- Points per level [kaif]: how many.
- Branches, and what each is for.
- The kinds of node: passive, new move, extra move slot, stat [kaif].
- What level 10 unlocks.

## [bot] Step 3: enemy numbers

- [bot] Check each encounter's numbers against the starting kits, solo and with 2 recruits.
- [bot] What each encounter pays: XP, gold, food, plant parts.

## [bot] Step 4: King Strongarm

- [bot] Health, soul and resistances. [kaif] High physical and soul constitution.
- [bot] Phases, and what changes in each.
- [bot] Pattern and summons. [kaif] Summons zombies; hunger, poison, blocks, area attacks, strong physical hits.
- [bot] Dominion I to III. [kaif] Already drafted on [Pathing](#pathing).
- [bot] What's different in the true-ending fight. [kaif] It's harder, and he dies.
- [bot] Every answer, and where on the map to find it.
- [bot] What the plaza tells you about him.

## [bot] Step 5: recruits

- [bot] Name, nation, common or rare. [kaif] About 8 common and 4 rare per act.
- [bot] How you get them: hired, at what price, or from which quest.
- [bot] Bars, damage type, size.
- [bot] 3 or 4 moves, using the move template.
- [bot] Which enemy or boss move it answers.
- [bot] Its tree. [kaif] Most recruits stop at level 5.

## [bot] Step 6: trees, gear, prices

- [bot] Tree nodes for both classes and every recruit.
- [bot] A few pieces of gear, one of each kind. [kaif] One unit, matching units, the whole party, outside fights.
- [bot] Prices, rewards and time costs. These go in the [balancing scratchpad](#balancing).

## [bot] What we need from Kaif

1. [bot] What should Test 1 answer, and how do you want to run it?
2. [bot] The ruler numbers: hero health, a normal hit, turns per fight, fights per act.
3. [bot] The open fight rules in the step 0 table.
4. [bot] Does the first test include a thin desert stub, or is it about fights only?
5. [bot] Is it fine to decide the tree's shape early and fill it late?
