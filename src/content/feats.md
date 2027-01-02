# Feats and gear

How troops level up, and what they can carry. From [Chat 3](#sources), messages 56 to 59. [kaif] The numbers are about the feel. They get balanced later.

## Levels

- [kaif] **Recruits stop at level 6, heroes at level 10.**
- [kaif] **XP per level follows Fibonacci:** 2 for level 2, 3 for level 3, 5 for level 4, 8 for level 5, 13 for level 6, then 13 each for levels 7 to 10. This replaces the old 1, 2, 3, 3, 4.
- [bot] Running totals: 2, 5, 10, 18, 31, 44, 57, 70, 83.
- [kaif] Levels come from many places. For now, fights: each encounter gives a fixed amount of XP, and you split it across your party. [Flower Fields](#flower-fields)
- [bot] The Flower Fields give 25 XP if you do all six. A solo Brawler reaches level 5 with 7 to spare. Split between him and a recruit, both reach level 4: 16 draws instead of 12, but worse ones. Spreading gives more draws, focusing gives better ones.

## Feats

[kaif] Each level up gives you **draws.** Each draw shows a few cards and you keep one. Named feats (message 57). Think Wynncraft raid or lootrun boons more than a skill tree.

| Level | Draws |
|---|---|
| 2 | [kaif] 2 common |
| 3 | [kaif] 2 common, 1 rare |
| 4 | [kaif] 1 common, 1 rare, 1 epic |
| 5 | [kaif] 2 common, 2 rare |
| 6 | [kaif] 1 common, 2 rare, 1 epic |
| 7 to 10 | [kaif] 2 rare, 2 epic, each level |

| Draw | Cards shown | Common | Rare | Epic | Legendary |
|---|---|---|---|---|---|
| Common | [kaif] 2 | 70% | 20% | 10% | 0 |
| Rare | [kaif] 3 | 50% | 30% | 15% | 5% |
| Epic | [kaif] 5 | 30% | 30% | 30% | 10% |

- [kaif] Each card's rarity is rolled on its own.
- [kaif] Epic is like Slay the Spire's rare. Each archetype has one defining legendary.
- [kaif] **Once a legendary has been offered, it's never offered again** (message 57).
- [kaif] Later the odds can lean towards archetypes you already have. Keep it simple for now.
- [bot] That's 16 picks by level 6 and 32 by level 10: exactly half of a 32-card recruit pool and a 64-card hero pool.

### What a card can give

- [kaif] HP, stamina, mana or soul.
- [kaif] A replacement for a starting attribute.
- [kaif] A new attribute: at the start of combat, passive, at the start of a turn, conditional, and so on.
- [kaif] A piece of gear. Unlike an attribute, gear can be moved to a recruit.
- [kaif] Resources. For now, gold.
- [kaif] A unique quest at a given plaza.
- [kaif] A recruit.
- [kaif] A new move. A troop has at most 4, so you usually replace one.

### Requirements

- [kaif] Higher-rarity cards often have a requirement. You can take the card, but it stays inactive until you meet it.
- [kaif] Usually it's archetype count ("at least 3 Berserker cards") or a restriction ("no cards from another archetype"). Sometimes something else: the Swashbuckler legendary might need you to have held 1000 gold at once.
- [kaif] Draws should favour cards whose requirements you meet, but sometimes offer one you don't. That's the late-scaling pick you build towards, like taking a weak-now rare in Slay the Spire for Act 3.
- [kaif] An activated card can never be turned off.
- [kaif] The game tries never to offer a dead draw.
- [kaif] A card that needs a move to activate keeps working after you replace that move. Only the part that uses the move stops.

### Pool sizes

- [kaif] About half a troop's pool by max level, counting class-agnostic cards. Recruits 28–36 cards, hero classes 56–72.
- [kaif] **The Brawler:** 10 class-agnostic cards (4 common, 3 rare, 2 epic, 1 legendary), and 19 per archetype (7 common, 6 rare, 5 epic, 1 legendary). 67 in all (message 57).
- [kaif] **For the MVP, half that:** 5 class-agnostic cards, and 3 common, 3 rare, 2 epic and 1 legendary per archetype. 32 in all (messages 66 and 67).
- [kaif] The full pools work with the full draw table because recruits stop at level 6 with about half a hero's pool. [bot] With the MVP's halved pools, a recruit would get nearly every card by level 6, so the MVP needs fewer recruit draws. Suggestion: one draw per level, as a placeholder.
- [kaif] **Every recruit joins at level 1,** with some exceptions, and has 2–3 archetypes.
- [kaif] **No skipping and no rerolling** a draw. Some gear can add more choice.
- [kaif] **Commons are generic** and mix well across archetypes. Higher rarities tie more tightly to what their archetype wants. Class-agnostic epics and legendaries are alternative powerhouses that still let you mix archetypes.

## Brawler cards so far

[kaif] The archetypes are **Berserker, Swashbuckler and Tactician.** [Classes](#classes)

### Berserker

| Card | Rarity | Gives |
|---|---|---|
| **Heavy Lifting** | [kaif] Common | +25 max HP. Heavy Lifting: 5% physical resistance, and start every fight with 2 strength |
| **Rage** | [kaif] Common | +50 max stamina. The move Rage: 2 turns of Rage (+66% attack damage, and Vulnerable II on yourself: +50% damage taken). 10 stamina, 10-action cooldown |
| **Buckle Brace** | [kaif] Common | Gear. +1 Dexterity each time the wearer takes damage in a turn, until the end of your next turn |
| **Mania** | [kaif] Rare. Needs Rage to activate | +50 stamina. Rage gives +75% instead. Start every fight with 6 strength. Every hit you make deals 3 damage to yourself |
| **Battle Cry** | [kaif] Rare | The move Battle Cry: Weak II and Vulnerable I for 2 turns on every enemy. 20 stamina, 10-action cooldown |
| **Blood Gem** | [kaif] Epic | +25 max HP. Gear: stores HP the wearer loses. At 40, deals 30 magic damage to every enemy and empties |
| **Mutilate** | [kaif] Epic | +20 max stamina. The move Mutilate: 15 damage twice to one target and Bleed II for 2 turns. 40 stamina, 3-action cooldown, so once a turn |

- [kaif] **Rage is the enabler,** with synergies across the archetype. Heavy Lifting is a generic upgrade that also suits the Swashbuckler.
- [kaif] **Mania's self-damage is blocked by block,** and it triggers Buckle Brace. That synergy is intended.
- [kaif] Damage fully absorbed by block doesn't trigger Buckle Brace (message 60).
- [kaif] **Blood Gem.** Extra HP lost on the tick that fills it is wasted; it goes back to 0. It can fire in the middle of a multi-hit: at 39 against a 3×4 attack, the first hit fills it and it fires, and if that kills the attacker the other hits never land.
- [kaif] Blood Gem is about the Berserker's only area damage, and it comes at a real cost.
- [kaif] Against the Allium Aegis, Blood Gem's hits resolve in order A1, A2, A3 and so on. The first two are redirected and kill the Aegis, then the other six enemies are hit normally. [Flower Fields](#flower-fields)

### Class-agnostic

| Card | Rarity | Gives |
|---|---|---|
| **Bulwark** | [kaif] Common | The move Bulwark: block 7 at the start of every turn, starting next turn. 25 stamina, 3-action cooldown. Was 10 (message 57) |

- [kaif] Class-agnostic because both the Berserker and the Tactician need it.
- [kaif] The dance it enables: Bulwark and set up on turns 1 and 2, then Rage from turn 3, topping up defence now and then.

### Swashbuckler and Tactician

- [kaif] Cards still to come.
- [kaif] Idea: a Swashbuckler rare that gives the hero 3 more trinket slots and every recruit 1 more, plus a decent trinket for immediate value. [bot] The trinket could pay out gold or resources, to fit the archetype.

## Status stacking

- [kaif] **Vulnerable, Weak and other debuffs:** different levels stay as separate stacks. Only the strongest one applies, and each counts down on its own. The same level adds turns (message 57). [bot] So Vulnerable I for 3 turns plus Vulnerable III for 1 is 1 turn of III, then 2 of I.
- [kaif] Weak II: −40% damage dealt. Vulnerable II: +50% damage taken.
- [kaif] Damage-over-time rule: [Balancing scratchpad](#balancing)

## Gear

- [kaif] **Gear** is the umbrella name. Three kinds: **armour, weapon, trinket.**
- [kaif] **The hero has 1 armour, 1 weapon and 3 trinket slots.** Recruits have their own slot layouts.
- [kaif] Slots, not weight.
- [kaif] Gear can be moved between troops. Enemies wear gear too.
- [kaif] A summon counts as a recruit, so it breaks solo (message 57).
- [kaif] **The weapon slot** is another slot for stronger gear, like armour (message 66).
- [kaif] Some gear and feats raise the 4-consumable limit.
- [kaif] Sources: merchants (the general merchant and the class merchant), notices, and some hard fights. Fight gear is weaker. [Merchants](#merchants)
- [kaif] **5 to 8 pieces of gear per act:** 2–4 from quests and 3–4 bought.
- [bot] Some gear works for the whole party (Golden Egg). It still sits in one troop's slot.

## [bot] Still open

- [bot] Recruit slot layouts.
