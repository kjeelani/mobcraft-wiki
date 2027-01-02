# King Strongarm, the fight

The Zombie Kingdom's boss, and the first boss of the MVP. From [Chat 3](#sources), messages 69 to 71. The story is on [Zombie Kingdom](#zombie-kingdom).

## What the fight tests

[kaif] Strongarm is very good at clearing a frontline, but does nothing to stop a backline from scaling. The fight tests whether you can:

1. [kaif] **Hold your frontline.**
2. [kaif] **Keep your hero alive.**
3. [kaif] **Win one of three ways:**
   - burst him in the first few turns, before his Barricade comes on;
   - use damage over time to cripple his mana or stamina cycle;
   - or clear the guards with magic and area damage, opening the way for melee attackers.
4. [kaif] **Reposition.** The burning spots left by Divine Judgement are a death clock. Gear and Tactician cards will allow repositioning. Each boss punishes bad or static positioning, easing players into moving units in Act 1.

- [kaif] Ranged units clear Massive Sweep: the Swashbuckler archetype, the desert's ranged magic users, and Nacreon.
- [kaif] **Without desert tools he should feel very hard, but not impossible.** It shouldn't be a fight where, out of 10 runs, he always ends above half HP.
- [kaif] If he needs tuning, tune his max HP, not his defences.

## King Strongarm

| | |
|---|---|
| HP | [kaif] 350 |
| Soul | [kaif] 500. Soul attacks can't realistically kill him |
| Stamina | [kaif] 200 |
| Mana | [kaif] 100 |
| Actions | [kaif] 3 a turn |
| Size | [kaif] 2×3: the front two columns, all three rows. The back column starts empty |
| Species | [kaif] Starvation III. [bot] Presumably 9 stamina per hit: I is 3, II is 6 |

**Gear**

| Gear | Effect |
|---|---|
| **Iron armour** | [kaif] 30% physical resistance |
| **Strongarm Shield** (sacred) | [kaif] **Bulwark III:** 21 block at the start of each of his turns. The Brawler's Bulwark card is Bulwark I |
| **Strongarm Sword** (sacred) | [kaif] **Dominance II:** whenever he deals more than 15 unblocked damage, he gains 5% physical damage for good. Each unit a Sweep hits counts separately |
| **The Crown** | [kaif] Every Repent gives him 50 more stamina, but costs him 10 HP. Almost a punishment |
| **Coagulant Seal** | [kaif] Bleed ticks give him stamina instead of taking it. Poison and burn still work |

[kaif] **Consumables:** 2 Greater Strength Potions (+5 strength) and 2 Greater Mana Potions (+100 mana). Drinking is free and doesn't use an action, like non-food consumables for the player.

## Zombie guards

| | Zombie guard | Elite spear guardian |
|---|---|---|
| HP | [kaif] 35. Was 50 (message 70) | [kaif] 50 |
| Armour | [kaif] Iron, 30% physical resistance | [kaif] Platinum, 40%, one of the highest in the game |
| Stamina | [kaif] 80 | [kaif] 80 |
| Actions | [kaif] 1 | [kaif] **2** |
| Species | [kaif] Starvation I | [kaif] Starvation I |
| Weapon | [kaif] Spear | [kaif] Every hit applies bleed. [bot] Suggested: 2Bl(1,2), 2% of max HP and 5 stamina a turn for 2 turns |

- [kaif] **Moves:** the Brawler's base kit (Defend, Bash, Thrust, Concentrate) plus **Sharpen**: +2 strength, no stamina. Enemies can have more than 4 moves.
- [kaif] **In front:** they cycle Defend, Bash, Thrust from a random start. They Concentrate only when out of stamina. Bash and Thrust reach as the Brawler's do.
- [kaif] **In the back:** they always Sharpen.
- [kaif] The elite guardian only appears in the [distraction notice](#events): three guards with the elite in the middle.
- [bot] One Defend, Bash, Thrust cycle costs 27 stamina, so a guard lasts about 9 actions. The elite, acting twice a turn, runs dry around turn 4 or 5 (message 71: intended).

## The cycle

[kaif] Costs are in stamina.

**Turn 1.** He stands in front.

1. **Massive Sweep** (20): 20 damage to everything in your front two columns (A1–2, B1–2, C1–2). Your back column is safe. [kaif] Damage open to tuning.
2. **Defend** (10): 20 block, on top of Bulwark's 21.
3. **Summon** (free): a zombie guard in the middle of his back column. If that's taken, the top cell, then the bottom.

**Turn 2.**

1. **Summon.**
2. **Summon.** His back column now holds three guards.
3. **Reposition** (20): the guards move to the front column, and he jumps behind them, into columns 2–3.

**Turn 3.** He's in the back.

1. **Full Fortification** (50): 30 block to all his troops, and Barricade for the king only, so his block stays. Changed from Barricade for everyone (message 70).
2. **Strong Together** (25): every troop gains a 10-point Dominance stack and +2 strength.
3. **Divine Judgement, part 1** (25 stamina, 66 mana): he raises the sword and imbues it with magic. Judgement takes 3 actions, running into the next turn.

**Turn 4.**

1. **Divine Judgement, part 2:** the sword glows blue.
2. **Divine Judgement, part 3:** 32 magic damage, then 32 physical, on the cell of your unit with the most current HP. Ties go to max HP, then random. The target can change between turns. It leaves a **permanent burning spot** there: at the end of each turn, a unit standing there at the start of the turn gets 3B(2,2). On a 2×2 unit, the spot goes on its top-right cell (top-left from the enemy's side).
   - Then he drinks a Mana Potion, if he has one.
   - Then a Strength Potion, if he has one.
3. **Repent:** loses 10 Dominance points and gains 150 stamina: 100, plus 50 from the Crown. It costs him 10 HP.

**Turn 5.**

1. If guards are alive, **Reposition** back to the front. If not, **Defend**.
2. **Massive Sweep.**
3. **Summon.**

Then the cycle continues.

- [kaif] **Mana:** if mana drain, such as burn, leaves him short for Judgement, he drinks a Mana Potion early. With no potions left, he spends those back-row turns defending all 3 actions instead.
- [kaif] **If every guard dies while he's in the back,** nothing stands in front of him, so melee can reach him.
- [kaif] Block stops any attack except soul.
- [kaif] Dominance comes only from unblocked hits and Strong Together. Guards get it from Strong Together only.

## Dominion

[kaif] Dominion debuffs you and your troops, never the boss. Strongarm's, confirmed (message 71): [Pathing](#pathing)

| Dominion | Debuff |
|---|---|
| I, hours 73–78 | [kaif] Hunger I |
| II, hours 79–84 | [kaif] Poison II and Hunger III |
| III, hours 85–108 | [kaif] Poison V and Eternal Starvation: troops lose all their stamina every turn |
| Hour 108 | [kaif] Soldiers bring you to him for an audience. You must fight |

## [bot] Notes

- **The mana schedule limits Judgement.** 100 mana and 2 potions give exactly 3 Judgements, on turns 3–4, 7–8 and 11–12. Then he only defends from the back row. That fits the boss target of 8–15 turns.
- **The potions are his enrage.** Strong Together adds +2 strength each cycle, and the potions add +10 in total, so he's at about +16 strength by turn 13. Massive Sweep then deals about 36 to every unit in your front two columns.
- **The Coagulant Seal counters Randy's Lacerator archetype,** which gives his Loyalty archetype a reason to exist.
- **The mana-drain strategy needs burn,** which comes from the desert. In the MVP, which leaves the desert out, every player will see all 3 Judgements.
- **Distraction fight, after the guard nerf:** about 183 effective HP, against about 225 before. That's near the top of an easy fight, as intended.
- **Tuning waits for the engine.** Simulate an expected party at about hour 60, then set his max HP.
