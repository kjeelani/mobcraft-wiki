# Classes

The hero you start a run as. From [Chat 3](#sources), messages 31 and 32, updated through message 59.

## What every class shares

- [kaif] **The hero gets 3 actions a turn** at the start of a run. Most recruits and enemies get 1. There are exceptions.
- [kaif] A class can use the same move more than once in a turn.
- [kaif] Eating food or using a consumable takes one of that unit's actions. Outside a fight, eating is free.
- [kaif] Whether the hero can use soul moves depends on the class or its feats.
- [kaif] **Every troop has at most 4 moves.** A feat that adds a move usually replaces one.
- [kaif] **Gear slots.** The hero has 1 armour, 1 weapon and 3 trinket slots. Recruits vary. [Feats and gear](#feats)
- [kaif] **Levels come as feats:** cards you draw and pick from. [Feats and gear](#feats)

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

**[kaif] Leather Armour** (starting relic). 10% physical resistance. Only the Brawler can trade it in: each plaza has a blacksmith who sells armour to replace it. [Merchants](#merchants)

**[kaif] Survivor** (passive). +25% physical damage while no recruits are on the field. It switches on partway through a fight if your last recruit falls. Summons count as recruits. Cut from +50% in message 35.

**[kaif] Moves**

| Move | Stamina | Does |
|---|---|---|
| **Defend** | 5 | Block 10 + Dexterity |
| **Bash** | 7 | 12 damage to a front-line enemy. Vulnerable I (+25% damage taken) for 2 turns |
| **Thrust** | 15 | 16 damage to a front-line enemy, and 8 to whatever is in the space directly behind it. Nothing there, no second hit. Against a 2×2 unit the space behind is still that unit, so both hits land on it |
| **Concentrate** | 0 | +10 stamina, and +1 Dexterity for the rest of the fight. Stacks. **Ends your turn**. Was +20 and +2 (message 50) |

- [kaif] **Dexterity** adds to every block.
- [kaif] No cooldowns on the starting moves. Some feat moves have them, counted in actions.
- [kaif] **Food is the usual way to refill stamina in a fight.** Eating takes an action and gives a big stamina boost. Concentrate is the fallback when you have no food.
- [kaif] **Gaining stamina over a fight should be rare,** like Slay the Spire's few in-fight scaling tricks. It feels good because it's rare.
- [kaif] **Stamina is the Brawler's clock.** It carries over between fights, so you may have to Concentrate. Most other units have no move like it, so a party without food can get stuck.
- [kaif] **You're meant to eat after every fight.** If you can't kill fast enough, you get slower.

**[kaif] Weaknesses.** Area attacks, and sustain: no healing moves. Struggles against ranged enemies.

**[kaif] Three archetypes** for his feats. Every feat card leans into one, or none. [Feats and gear](#feats)

- **Berserker.** Big burst at the cost of HP. Better with no recruits nearby. Strong against late scalers and single targets; weak against lots of HP, block, healing or swarms. The only archetype where the Brawler can gain magic resistance.
- **Swashbuckler.** Gathers resources better, multi-hits, and summons cannons for decent area damage. Fewer strong combat cards. Best as a support that enables strong recruits.
- **Tactician.** Pure battlefield support: extra turns, moving troops, buffs, and Tactics (rituals that pay off big when a board condition is met). Needs the right recruits. Leaned into fully, he may have no damaging move at all.

[kaif] Earlier directions (chat 3, message 31): rallying and berserking; aggro and resistance; a solo build; Bleed and Vulnerable finishers.

## The Alchemist

- [kaif] Weaker alone, stronger with units to buff.
- [kaif] **Midas' Compass** (starting relic). Start with 150 extra gold, so 250 in all, and earn 25% more gold from every encounter.
- [kaif] Starting gold makes it a good class for going shopping in another region early.
- [bot] Still needed: its bars, its moves and its passive.

## [bot] What I noticed

- [bot] **Survivor makes recruiting feel like a loss at first.** Your first recruit switches off +25%, and the recruit only adds one action. The recruit has to be worth more than that on day one, or players stay solo.
- [bot] **Concentrate at +10 and +1 ends the stall.** At +20 and +2, leaving one weak enemy alive and Concentrating every turn gained stamina for free. At +10 and +1 the same stall costs 37–96 stamina. It was the stamina, not the Dexterity, that made stalling work. [Balancing scratchpad](#balancing)
- [kaif] **Food is the Brawler's real rest.** A rest heals HP and refills mana. Food refills stamina.
- See the [first balance read](#balancing) for how the Brawler does against the Flower Fields.
