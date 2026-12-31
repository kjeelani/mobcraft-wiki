# Classes

The hero you start a run as. From [Chat 3](#sources), messages 31 and 32.

## What every class shares

- [kaif] **The hero gets 3 actions a turn** at the start of a run. Most recruits and enemies get 1. There are exceptions.
- [kaif] A class can use the same move more than once in a turn.
- [kaif] Eating food or using a consumable takes one of that unit's actions. Outside a fight, eating is free.
- [kaif] Whether the hero can use soul moves depends on the class or its skill tree.

## The Brawler

[kaif] The first class. Leather armour, a shield and a spear.

| | Start of a run |
|---|---|
| Health | [kaif] 100 |
| Soul | [kaif] 100. High soul constitution |
| Stamina | [kaif] 100. Carries over from fight to fight |
| Mana | [kaif] 0 |
| Resistance | [kaif] 10% physical, from Leather Armour. No magic resistance |
| Gold | [kaif] 100 |

**[kaif] Leather Armour** (starting relic). 10% physical resistance. Only the Brawler can trade it in: each plaza has a blacksmith who sells unique armour relics to replace it.

**[kaif] Survivor** (passive). +25% physical damage while no recruits are on the field. It switches on partway through a fight if your last recruit falls. Summons count as recruits. Cut from +50% in message 35.

**[kaif] Moves**

| Move | Stamina | Does |
|---|---|---|
| **Defend** | 5 | Block 10 |
| **Bash** | 7 | 12 damage to a front-line enemy. Vulnerable I (+25% damage taken) for 2 turns |
| **Thrust** | 15 | 16 damage to a front-line enemy, and 8 to whatever is in the space directly behind it. Nothing there, no second hit. Against a 2×2 unit the space behind is still that unit, so both hits land on it |
| **Concentrate** | 0 | +20 stamina, and +2 Dexterity for the rest of the fight. Stacks. **Ends your turn** |

- [kaif] **Dexterity** adds to every block.
- [kaif] No cooldowns for now. Some skill-tree moves will have them.
- [kaif] **Stamina is the Brawler's clock.** It carries over between fights, so you may have to Concentrate. Most other units have no move like it, so a party without food can get stuck.
- [kaif] **You're meant to eat after every fight.** If you can't kill fast enough, you get slower.
- [bot] Starting at 100, Bash and two Thrusts (37) twice leaves 26. From turn 3 the Brawler can afford two attacks and a Concentrate each turn: about two thirds of full damage. A whole turn is lost only if stamina hits 0.

**[kaif] Weaknesses.** Area attacks, and sustain: no healing moves. Struggles against ranged enemies.

**[kaif] Skill tree directions.** Details later.

- Rallying troops and berserking.
- Drawing aggro and gaining resistance.
- A solo build: bonuses for hoarding relics, and more actions the fewer recruits you have.
- Bleed and Vulnerable set-ups for big finishers.

## The Alchemist

- [kaif] Weaker alone, stronger with units to buff.
- [kaif] **Midas' Compass** (starting relic). Start with 150 extra gold, so 250 in all, and earn 25% more gold from every encounter.
- [kaif] Starting gold makes it a good class for going shopping in another region early.
- [bot] Still needed: its bars, its moves and its passive.

## [bot] What I noticed

- [bot] **Survivor makes recruiting feel like a loss at first.** Your first recruit switches off +25%, and the recruit only adds one action. The recruit has to be worth more than that on day one, or players stay solo.
- [bot] **Concentrate can still be stalled for.** Leave one weak enemy alive and Concentrate once a turn for +20. Whether that's worth it depends on how much stamina food gives and how often rations drop.
- [kaif] **Food is the Brawler's real rest.** A rest heals HP and refills mana. Food refills stamina.
- See the [first balance read](#balancing) for how the Brawler does against the Flower Fields.
