# Fights

How combat works, and what the Act 1 bosses test. Updated after message 10.

## A turn

1. You see the enemy group and what it plans to do first.
2. You place your units. After that, you see each new plan at the start of every turn.
3. Each of your units takes up to one action: attack, block, eat, recharge and so on.
4. You end your turn.
5. The enemies do what they showed you.

- [leaning] Turn-based. One action per unit, then the enemy side goes.
- [leaning] No cards. Every unit has fixed moves, always available unless on cooldown or disabled.
- [leaning] Attacks are certain. No chance rolls.
- [leaning] **If your hero dies, the run is over**, even with recruits still standing.
- [leaning] A recruit who falls is gone for good.
- [leaning] You see the enemies before you place your units.
- [leaning] Enemy plans are visible, and they point at spaces.
- [raw] Enemies come in set groups made for each farming spot or quest, and each creature follows a set pattern of moves.

## Three kinds of attack

| | Physical | Magic | Soul |
|---|---|---|---|
| Runs on | Stamina | Mana | Your own soul bar |
| How it refills | Eating | Recharging during the fight | Resting, certain merchants |
| Between fights | Carries over | Full at the start of each fight | Carries over (my reading) |
| How fast it drains | Slowly | Quickly | Your choice, each attack |
| Reach | Close or ranged | Close or ranged | Typically always ranged |
| Stopped by | Resistance, shields, barriers | Resistance, shields, barriers | Nothing. Hits the soul bar directly |
| Best against | Depends on the enemy | Depends on the enemy | Ghosts, dust spirits, blazes, Stray Soul |

- [leaning] **Soul attacks cost some of your own soul.** Used carelessly, one can kill the unit using it.
- [leaning] You get soul back by resting, from certain merchants, and in a few other ways.
- [leaning] **A unit dies when its health or its soul runs out.** Two ways to win, and two ways to lose.
- [leaning] Every unit has a **soul bar**. Most mobs have a large one, so soul attacks are a poor choice against them.
- [leaning] Ghost-like enemies resist most or all physical and magic damage, but have a small soul bar.
- [leaning] **Eating takes your action** in a fight, but not outside one. Food also gives buffs.
- [leaning] Food comes from mob drops, merchants and quests.
- [leaning] Mana works like the Regent's Stars: it runs out fast, so you keep recharging.

## Poison and hunger

- [leaning] **Hunger** drains stamina. Eternal Starvation takes all of it every turn.
- [leaning] **Poison** grows each turn, and physical resistance changes how much it hurts.
- [leaning] **The feel:** Poison II is a slow threat you can outrun. Poison V is a death sentence in about three turns.
- [idea] The formula is parked in the [balancing scratchpad](#balancing).
- [idea] A party built on magic barely feels hunger. That's fine against Strongarm, because poison still hits them.

## Position

- [leaning] **You place units before the fight and can't move them during it**, unless a move says so.
- [leaning] That makes repositioning moves powerful. You can swap a resistant unit into the space about to be hit.
- [leaning] A close attack can't reach a unit standing behind another. You have to kill the front one first.
- [leaning] A ranged attack can hit across.
- [raw] The grid is 3 by 3. Most units take one space. Some take 2 by 2 or 3 by 1.
- [leaning] A typical party is you plus 2 recruits in Act 1, 4 in Act 2 and 6 in Act 3.
- [raw] Up to 8 recruits plus you. Summoners need empty spaces.
- [idea] Names for close and ranged: **Melee and Reach**, or **Strike and Throw**. "Reach" is short and says exactly what it does.

## Act 1 bosses

| Boss | What it does | What it resists | How you beat it |
|---|---|---|---|
| **King Strongarm** (zombies) | Summons zombies. Hunger and poison. Blocks, area attacks, strong physical hits | High physical and soul constitution | Magic, some area damage, and a way to survive big hits |
| **Soulmass** (skeletons) | Soul masses holding together bones and wood. Builds up to huge physical and soul attacks | High magic resistance | Physical to break the shell, then soul to strike each mass |
| **Temple Evoker** (desert, code name) | Summons automatons. Sandstorms weaken your physical side. A ritual from turn 1 raises its magic every turn | Immune to physical and magic until its automatons die. Automatons resist magic and are immune to soul | Physical on the automatons, then physical on the Evoker |

Where to get stronger: **physical** from the zombies, **magic** from the desert, **soul** from the skeletons.

## How enemies choose a target

You agreed to one fixed habit per enemy. The details below are still my suggestions. The aim is that a player can learn it, the way they learn a fight in Slay the Spire.

- [leaning] Each enemy has one habit, and it never changes.

**How it works.** The habit picks the target at the start of the turn. The target then locks to a space and is shown on the grid.

| Habit | Who it hits | Who might have it |
|---|---|---|
| **Straight ahead** | The first unit in its own lane | Zombies |
| **Back line** | The unit furthest back | Skeleton archers |
| **Weakest soul** | The unit with the smallest soul bar | Ghosts and soul creatures |
| **Area** | The same set of spaces every time, such as the whole front row | Automatons and bosses |

- [idea] **Give each nation its own habit.** Players then learn the nation, not just the monster. In zombie land you need a strong front. In skeleton land you guard the back.
- [idea] **Lock onto the space, not the unit.** If you swap someone else in, they take the hit. That's what makes your repositioning moves strong.
- [idea] **Ties go to the front, then the left.** Same rule everywhere.
- [idea] **Enemies act in a set order, shown by number.** If the first one kills your front unit, the player can see that the second will hit whoever stood behind.

### The empty space problem

If attacks only hit fixed spaces, a small party early in a run could stand in safe corners and never be hit. So split attacks in two:

- [idea] **Aimed attacks always find someone.** If the lane is empty, they go to the nearest lane with a unit in it.
- [idea] **Area attacks hit their spaces, full or empty.** These you can avoid by placing well.

### One fight as an example

| Enemy | Habit | Turn 1 | Turn 2 | Turn 3, then repeat |
|---|---|---|---|---|
| Zombie Brute, left lane | Straight ahead | Hit for 8 | Hit for 8 | Slam the front row for 12 |
| Zombie, middle lane | Straight ahead | Hit for 5 | Block | Hit for 5 |
| Bone Thrower, right lane | Back line | Hit for 4 | Hit for 4 | Hit for 4 |

First time, you put your weakest unit at the back and the Bone Thrower picks it off. Next time you know: something sturdy at the back, a blocker on the left, and be ready for the slam on turn 3. That's learning, not luck.

## What I noticed

- [leaning] **Soul gets past the Evoker's ritual**, so there are two ways to win: break the automatons with zombie strength, or go around them with skeleton soul magic.
- [idea] **A strong hero pays off through better actions, not more of them.** A levelled-up Brawler still acts once a turn, so their moves have to be worth two of anyone else's.
- [idea] **Soulmass could pay its own price.** If its huge soul attacks cost it soul too, surviving them is a way to win.
- [idea] **Warn before a fatal move.** If a soul attack would kill the unit using it, say so on the button. Then it's a sacrifice, not an accident.
- [idea] **Keep enemy groups to about four.** Nine plans at once is too much to read, especially on a phone.
- [idea] **Watch the number of bars.** Health, soul, stamina and mana across nine units is 36 bars, though an Act 1 party of 3 makes this much milder. Still, give each unit stamina or mana, not both.
- [idea] **Nobody should be stuck with nothing to do.** Give every unit one weak, free move for when stamina is gone and there's no food.
- [idea] **100% resistance needs a warning.** It's fair because you know the boss from move one, as long as the town tells you what it resists.

## Soulmass, both versions

- [leaning] **Neutral.** It splits into 2, then 4 smaller masses, each hitting 75% as hard. Needs high physical burst and decent area soul damage.
- [leaning] **True.** A Husk Shaman performs a 15-turn ritual and you survive it. Needs debuffs and healing.
