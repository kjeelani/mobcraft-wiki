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

**[kaif] Survivor** (passive). +50% physical damage while no recruits are on the field. It switches on partway through a fight if your last recruit falls. Summons count as recruits. [kaif] Might need tuning if it's too strong.

**[kaif] Moves**

| Move | Stamina | Does |
|---|---|---|
| **Defend** | 5 | Block 10 |
| **Bash** | 7 | 12 damage to a front-line enemy. Vulnerable I for 2 turns |
| **Thrust** | 15 | 16 damage to a front-line enemy, and 8 to the enemy directly behind it. Against a big unit with nobody behind, all of it goes into that unit |
| **Concentrate** | 0 | +20 stamina, and +2 Dexterity for the rest of the fight. Stacks |

- [kaif] **Dexterity** adds to every block.
- [kaif] No cooldowns for now. Some skill-tree moves will have them.
- [kaif] **Stamina is the Brawler's clock.** It carries over between fights, so you may have to Concentrate. Most other units have no move like it, so a party without food can get stuck.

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

- [bot] **Survivor makes recruiting feel like a loss at first.** Your first recruit switches off +50%, so the hero loses a third of their damage and the recruit only adds one action. The recruit has to be worth more than that on day one, or players stay solo.
- [bot] **Concentrate can be farmed.** Leave one weak enemy alive, then Concentrate three times a turn for +60 stamina. That trades a few HP for a full bar. Limiting it to once a turn would stop it.
- [bot] **Rests don't help the Brawler's main problem.** A rest heals HP and refills mana, but his clock is stamina. Food is his real rest.
- See the [first balance read](#balancing) for how the Brawler does against the Flower Fields.
