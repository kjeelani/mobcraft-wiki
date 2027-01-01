# Balancing scratchpad

Raw numbers, parked for a balancing session later. Nothing here is a decision. The feel comes first, and the numbers get chosen to create it.

## Time

- [kaif] **Time is hours now.** 72 per act, then Dominion I from 73 to 78 and Dominion II from 79 to 84. [bot] Dominion III from 85.
- [kaif] The boss can be challenged from 48 hours on, from its plaza.
- [kaif] Flower Fields: 2 hours from the plaza. One encounter: 3 hours. Plaza to plaza: about 8 hours.
- [kaif] A rest: 3 hours. Heals 33% of every unit's HP and refills mana.
- [kaif] Earlier, about 80 per act: 5 to reach a farming spot, 7 per encounter. Replaced by the hours above.
- [kaif] Desert temple expedition: worth about 30 if done separately, minus 6 because you can't spread it out. So 24.
- [bot] 24 is exactly one day in hours, and Kaif called it "an entire day". That's a good sign for making time literally hours.

## Damage

- [kaif] **Raw first, then percentages, then block.** Percentages of one damage class all add together. Example: (10 + 4 strength) × (1 + 0.25 gear − 0.2 Weak + 0.33 Vulnerable − 0.25 resistance) − 5 block.
- [kaif] Damage always rounds down.
- [kaif] Vulnerable I: +25% damage taken (it was 33% in the example above). Weak I: −20% damage dealt. Physical and magic only, never soul.
- [kaif] Bash applies Vulnerable even when its damage is fully blocked.
- [kaif] **Block resets at the end of the enemy turn.** Only units with Barricade, like the Flesheater, keep it.
- [kaif] **Thorns** deal their damage back on every physical hit. Block absorbs it, like Slay the Spire.
- [kaif] **Blind I:** −25% physical, magic and soul damage. Each new stack adds to its duration.
- [kaif] **Area hits resolve in order** A1, A2, A3, B1 and so on. Redirects (the Allium Aegis) follow the same order.
- [kaif] Debuff stacking (Vulnerable, Weak): [Feats and gear](#feats)
- [kaif] Balanced around about 90 HP, a bit more than Slay the Spire. Resistances and damage types mean it won't match exactly.

## Levels and party

- [kaif] **Now Fibonacci:** 2, 3, 5, 8, 13, then 13 each for levels 7 to 10. Recruits stop at 6, the hero at 10. [Feats and gear](#feats)
- [kaif] Earlier: 1, 2, 3, 3, then 4 each for 6 to 10, with recruits stopping at 5. Replaced (message 56).
- [kaif] Recruits wanted: 2 in Act 1, 4 in Act 2, 6 in Act 3.
- [kaif] Alchemist might start with 150 gold.
- [bot] Hero health around 100, stamina 100. Placeholders.

## Damage over time

- [kaif] **One stacking rule for poison and burn** (message 52). Write an application as AX(C,D): A is its damage, C its level, D its turns.
  - Same level: A1X(C,D1) and A2X(C,D2) merge into (A1+A2)X(C, max(D1,D2)).
  - Different levels stay as separate stacks, shown separately.
  - [bot] Assumed to apply whenever they land, not only on the same turn.
  - This replaces poison's "add the turns" rule below.
- [kaif] **Burn** is flat: A% of max HP every turn, for D turns. 3 burn for 4 turns is 12% in all. Each turn it also drains 5 × level mana.
- [kaif] **Bleed** works like burn but drains stamina.
- [kaif] Burn mostly comes from the Desert Tribes. The Flesheater takes 2× burn damage, the Wood Golem 3×.

## Poison and hunger

- [kaif] **New formula** (chat 3): each turn it hits for base × (1 + (turn − 1) × level × 0.5), rounded down. Turn counts from when it was applied.
- [kaif] Each tier is its own stack. A new application of the same tier adds its damage and its turns to that tier's stack. [kaif] Replaced by the damage-over-time rule above: turns now take the longer of the two.
- [kaif] Ticks at the end of the applier's side's turn. Resistance and block don't touch it.
- [kaif] Example: 3 Poison II for 3 turns shows 3P(3,II), then 6P(2,II). Add 3 Poison I for 3 turns: 3P(3,I). Add 3 Poison II again on turn 3: 12P(4,II) and 4.5P(2,I).
- [bot] With base 3, Poison V hits 3, 10, 18, 25: 56 in four turns. To keep "Poison V kills in about 3 turns", Dominion III's poison needs a base near 10.
- [kaif] Earlier: Poison II kills a hero on its own in 8 to 10 turns, Poison V in 3. First formula (5 + turns) × debuff modifier × physical multiplier. Replaced.
- [kaif] Strongarm's Dominions: Hunger I, then Poison II with Hunger III, then Poison V with Eternal Starvation.

## Farming spots

- [kaif] Two easy encounters first, then a hard one. Pool of 4 easy and 2 hard. Closed for 24 hours after you beat the hard one.
- [kaif] Pirate Cove: up to 3 encounters from a pool of 6.
- [kaif] Desert temple: fight, fight, fight, elite, fight, rest. Pays 3 pieces of gear and a lot of gold.

## Quests

- [kaif] Each nation has a pool of 9. A board shows up to 3.

## [bot] First read: a solo Brawler in the Flower Fields

[bot] Kaif's question: with these numbers, does an average player need 2 to 3 rests an act, and a skilled one at least 1? Assumes Survivor is on and the Brawler places well.

| Encounter | Turns | HP lost | Stamina spent | Why |
|---|---|---|---|---|
| Infested Zombies | 2 | About 10 | About 65 | Bash then Thrust deal 18 + 29 = 47 to a 30 HP zombie. Thrust's 12 pierce softens the Lobber. Starvation adds about 15 stamina |
| Burrowed Flesheater | 1 | 0 | About 25 | B1 is empty, so B2 is in reach. Bash leaves 7 block, Thrust deals 29 − 7 = 22 to its 20 HP. The vines die with it |
| Nectar Collectors | 2 to 3 | About 10 to 15 | About 100 | Bash and two Thrusts deal 104 to the Brute before it acts. Standing in row C dodges Smash anyway |

**[bot] The HP budget Kaif described**

| | Average player | Skilled player |
|---|---|---|
| Rests | 2, so 100 + 66 = 166 HP | 1, so 133 HP |
| HP left for the boss | About 70 | About 80 |
| HP to lose before the boss | About 95 | About 55 |
| Per easy or quest fight | About 7 | About 4 |
| Per hard fight | About 12 | About 7 |
| Per special fight | About 17 | About 10 |

[bot] Assumes 6 normal fights, 2 special and 3 quest fights, with a special worth 2.5 normal ones.

**[bot] Read: too easy where it counts, and stamina is doing all the work.**

- [bot] HP lost is close to the skilled target, but only because fights end in 1 or 2 turns. The enemies' designs never get to show: the Brute dies before Smash, and Photosynthesize never builds up.
- [bot] The hard fight costs about the same HP as the easy ones. It should cost about twice as much.
- [bot] Stamina is the real cost: 25 to 100 a fight from a bar of 100. Rests don't refill it, and Concentrate can be farmed by leaving one weak enemy alive.
- [bot] The cause: a 3-action hero with Survivor and Vulnerable deals 65 to 105 in one turn. Enemy HP is sized for something nearer 25.

**[bot] How I'd tune it, in order**

1. [bot] **Set how long fights should last.** For example: easy 3 turns, hard 4 to 5, special 5 to 6, boss 8 to 10. The Brute's cycle is 5 turns, so a hard fight should last at least until its first Smash.
2. [bot] **Size enemy HP to the hero's steady output, not their best turn.** Solo, with a Concentrate in most turns, that's about 45 a turn. Infested Zombies at 3 turns would want about 135 total, not 80. The Brute should survive a 105 burst: about 140 to 160.
3. [bot] **Then tune enemy damage to the HP table above.** Today's 10 to 14 raw a turn looks about right once fights last 3 or more turns and the Brawler spends an action on Defend.
4. [bot] **Check every fight twice: solo, and with 2 recruits.** Survivor makes a solo Brawler stronger than a Brawler with one recruit. Decide which you want early in Act 1.
5. [bot] **Settle stamina.** Does a rest refill it? Is Concentrate limited to once a turn? Then aim for one fight to cost about what one Concentrate a turn covers.
6. [bot] **Make the puzzle fight a puzzle.** The Flesheater shouldn't be in reach on turn 1. Put a vine on B1, or give it more block than a full 3-action burst.

**[bot] Second read, after the 25% pass**

[kaif] Survivor at +25%, Vulnerable I at +25%, enemy HP and block up 25%, Beekeepers at 25, and Concentrate ends your turn.

| Encounter | Solo Brawler, full stamina | With a party |
|---|---|---|
| Infested Zombies | [bot] 2 turns, or 3 if Photosynthesize lands. A front zombie dies to Bash and Thrust by only 2 HP | [bot] About 3 turns |
| Burrowed Flesheater | [bot] Still dies on turn 1: 63 against 31 block and 25 HP | [bot] Left on about 4 HP and unburrowed. The trap works |
| Nectar Collectors | [bot] 4 turns, about 10 to 15 HP. 3 bees, no Honeycomb | [bot] Lose a turn and a Beekeeper reaches Honeycomb |

- [bot] Still open: the solo Flesheater, which needs block plus HP above 63. The Brute still never lands a Smash. It would need about 130 HP to survive two solo turns.
- [kaif] **Slower fights cost stamina tempo.** You're meant to eat after every fight. [bot] From turn 3 a solo Brawler can afford two attacks and a Concentrate each turn.

**[bot] The time budget is full**

| Average act | Hours |
|---|---|
| Two trips to the Flower Fields and back | 8 |
| 6 normal encounters | 18 |
| 2 special encounters, about 6 each | 12 |
| 3 quests, about 4 each | 12 |
| 2 rests | 6 |
| One trip to another plaza and back | 16 |
| **Total** | **72** |

[bot] Special and quest costs are guesses. If they're right, the average run uses every hour, and anything extra spills into Dominion. That may be exactly the squeeze you want. If not, encounters at 2 hours free up 6.

## [bot] Third read: a solo base Brawler, with the new encounters

From messages 41 to 56. [bot] A search over the Brawler's turns against each fight's fixed enemy moves. Assumes the player sees enemy intents. Starting at 100 HP and 100 stamina. All numbers are from a rough simulator and good to about ±10 HP.

**[kaif] What Kaif wants from a base Brawler**

- [kaif] Every fight costs at least a little HP, even played perfectly.
- [kaif] Infested Zombies can be won gaining stamina if played well. The Flesheater always costs some chip, but can gain stamina if you burst the block well. The Cow Herd should never leave him with more stamina than he started with.
- [kaif] A hard fight takes more than half his HP, but he survives. He beats the Golem and loses to the Armada, only just.

**[bot] Concentrate was the engine of every stall.** At +20 stamina and +2 Dexterity, leaving one enemy alive and Concentrating every turn cost 0 HP in every fight but the Cow Herd, and gained stamina. Dexterity alone doesn't allow it; the stamina does. At [kaif] +10 and +1, the same stall costs 37–96 stamina, and careful play still costs only 0–3 HP, or about 8 in the Cow Herd.

**[bot] Effective HP is low compared with Slay the Spire.** In Slay the Spire's first act, easy fights have about 50 HP and take the starter deck about 3.5 turns; hard fights about 80 and 5.5 turns. Scaled to the Brawler's damage, easy fights here sit at about 130–160 effective HP. Suggested targets: easy about 140–170, hard about 230–280.

**[bot] Knobs, strongest first:** damage that ignores block; damage per turn, and spikes above 20; effective HP; enemy scaling; healing; resistance and thorns.

**[bot] Chip fixes to consider:** Spore Lob poisons even when blocked. The Flesheater gains 10 block on every Recycle. Massive Smash base 18 (45 after two Wind Ups). Honeycomb also gives the Brute strength.

| Fight | Fastest line | Careful line |
|---|---|---|
| Cow Herd, Minotaur 90 HP | [bot] 3 turns, −19 HP | [bot] −8 HP |
| Nectar Collectors, Brute 150 | [bot] 4 turns, −35 HP | [bot] Within 6 turns, −5 HP |
| Wood Golem, 140 HP | [bot] 2 turns, −97 HP | [bot] 4 turns, −51 HP |
| Wood Golem, 160 HP | [bot] 3 turns, −97 HP | [bot] 4 turns, about −88 HP |
| Flora Armada, as written | [bot] Lost. 90–140 enemy HP left | |
| Flora Armada, Ramparts 50, Priestesses Chlorophyll III | [bot] Won 1 seed in 3 for −86 HP. Lost the rest narrowly | |

- [bot] Wood Golem at 150 HP should cost about 65–70 on a careful line. [kaif] Set at 150 (message 56).
- [bot] Against the Golem, the careful line Defends first each turn so block eats the thorns.
