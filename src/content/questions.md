# Open questions

The mechanics are clear enough. Now it's story and places.

## Now

**1. Who is the Husk Shaman?** Why can a desert husk calm skeleton spirits? Shaman or Diviner? You'll answer this later.

**2. What kills you at the end of a winning run?**

**3. Names** for the illager-like people, the Players, and the End.

## After that

- The Act 2 and Act 3 regions. Frost first, with Sean.
- [bot] Is the frost region's horror found or shown? Hidden rooms and optional fights, like the [Whiteward](#story-references), or on the main road?
- [bot] One thematic question each for Act 2 and Act 3, with three regions as three reflections, like Act 1.
- Is replaying a finished quest line fun?
- Real-world political crises caused by new technology, for the desert.

## Mechanics, for the first fight test

From [Chat 3](#sources). The plan is on [Testing the mechanics](#test-framework).

- [bot] Should a solo Brawler kill the Flesheater on turn 1? Should the Brute ever land a Smash against him?
- [bot] How much stamina does each food give, and what does it cost?
- [bot] Should a solo Brawler be stronger than a Brawler with one recruit, early in Act 1?
- [bot] What does Starvation II do? Who do Tackle and Leech aim at? Who does Feed hit?
- [bot] Are the vines' 25 stamina each part of the Flesheater's shared pool?
- [bot] Which encounters always drop gear, and which piece? Does each special fight have its own unique epic?
- [bot] The Alchemist's bars, moves and passive.
- [bot] Does the damage-over-time merge rule apply any time, or only to stacks landing on the same turn?
- [bot] Which plant enemy got +20% HP instead of armour (message 42)?
- [bot] What slots does each recruit have?

## MVP

The open tickets for a playable Act 1 are on [MVP tickets](#mvp): what Kaif designs next (the recruits, now that [King Strongarm](#strongarm) is done), five short questions, and what Claude is making.

## Things we need to make

- **The Act 1 recruit list.** About 12 units. For each: nation, damage type, moves, and whether you hire them or earn them.
- **Prices, later.** Everything numeric waits in the [balancing scratchpad](#balancing).
- **Encounters** for each farming spot, with habits and move patterns. The [Flower Fields](#flower-fields) has all 6. Next: the quest's special encounter.
- **Feats** for the Swashbuckler and the Tactician, and the rest of the Berserker. [Feats and gear](#feats)
- **Recruits.** The Zombie Kingdom's three rare recruits are on [Notices](#events). Still needed: their moves, each region's epic recruit, and the other nations' recruits.
- **About 10 pieces of Act 1 gear**, covering each kind: one unit, matching units, whole party, outside combat.

## Answered

| Question | Your answer |
|---|---|
| Which engine? | Godot |
| Which platform? | PC first, phone later |
| What do we design first? | Act 1 |
| What do you do on your turn? | Pick from each unit's fixed moves. No cards |
| How do drops work? | Gold always, times 1, 1.5 or 2 by difficulty. Consumable 50%, +10% per miss, resets on a drop. Specials drop a unique epic plus a roll. [Loop per run](#run-loop) |
| How many consumables can you hold? | 4 at the start |
| Is 8 gear an act a hard cap? | No, it's the normal top. Risky players can go past it |
| What are quests called now? | Notices. A board per nation in each plaza: slay, recruit, misc. Random order, one kind per row |
| What does Dominion do? | Debuffs you and your troops until the act ends, never buffs the boss. III runs 85–108, then you're forced to fight |
| What does rest do? | All stamina, 33% HP, +10 max mana for good. Not soul. 8-hour cooldown |
| What are mana and soul? | Mana is magic's stamina and refills every fight. Soul is a grey bar under HP: unblockable, not healed by rest, carries over |
| How big is a party? | As many as fit on the 3×3 grid, up to 9 |
| What level do recruits join at? | 1, with some exceptions. Each has 2–3 archetypes |
| How does Exoskeleton work? | It caps each physical hit. Under Nacreon's curse it's a floor instead, applied before block |
| What does a weapon do? | It's another slot for stronger gear, like armour |
| Can you skip or reroll a feat draw? | No. Some gear adds choice |
| Gold per fight? | 30–40 in the Flower Fields, 40–55 in the Cove, before the difficulty multiplier |
| Does each nation have a damage type? | Yes. Zombies physical, skeletons soul, desert magic. No Zombie Kingdom event sends you to the desert |
| How long is a fight? | Always 3 hours, however hard |
| How long should each kind of fight last? | Easy 3–4 turns, hard 4–6, special 5–10, boss 8–15 |
| How do levels work? | Fibonacci XP. Each level gives feat draws. [Feats and gear](#feats) |
| Does block stay? | No, it resets each enemy turn. Only Barricade keeps it |
| Can resistance and Vulnerable cancel out? | Yes, on purpose |
| Gold per act? | About 800 on average, up to about 1,200 if you choose gear over XP |
| How do poison and burn stack? | Same level merges damage and keeps the longer duration; different levels stay separate |
| What do enemy plans point at? | Spaces |
| How long is an act? | 72 hours. Dominion I from 73 to 78, II from 79 to 84. The boss opens at 48 hours, from its plaza |
| What happens past 72 hours? | The boss's Dominion, in three steps, until the act ends |
| What happens to a dead unit's gear? | You keep it |
| Can you farm one spot forever? | No. Two easy encounters, then a hard one, then it's closed for 24 hours. Pool of 4 easy and 2 hard |
| Can soul get past the Evoker's ritual? | Yes |
| Why are zombies and skeletons at peace? | They aren't hostile now. The wall is an uneasy truce that suits both, to shut out their shame |
| Is there a fight in the desert's neutral ending? | Yes. The Templar fights you as practice for his ritual |
| How do you leave in the desert's true ending? | The other nations let you |
| Does the crown control, or remind? | It controlled once. Now only the memory is left |
| Does a quest line stay after its true ending? | No, it's done for good, for now |
| What makes the story move forward? | A quest line per boss after about 3 wins. Its true ending gives a memory. Nine unlock the true Act 4 |
| Is the hero one of the Players? | They're human, and can rewind time by dying |
| What can you see on the map? | Every place, and how many quests each board has. Not the quests or the goods |
| What makes fights harder? | The place, and your build. Each spot goes easy, easy, hard |
| What refills between acts? | Health, soul and stamina |
| Is there more than one kind of equipment? | Yes, it's all called gear: armour, weapon, trinket, each with slots |
| How do enemies pick targets? | One fixed habit each |
| What is Act 1 about? | Generational guilt. One question, answered three ways: uprising (Zombie Kingdom), negotiation (Skeleton Republic), breaking free (Desert Tribes) |
| How is Act 1's question worded? | Does holding on to a past wrong protect us from it, or make us repeat it? |
| What is the desert region called? | The Desert Tribes |
| What happens to a fallen recruit? | Gone for good |
| How do you gain recruits? | Hired or through quests, depending on the recruit |
| Do fights and quests cost moves? | Yes, and moves are now called time, counted in hours. An encounter is 3 hours |
| Can units move during a fight? | No. You place them beforehand, unless a move lets you |
| What does a soul attack cost? | Some of your own soul. It can kill you |
| Does an empty soul bar kill a unit? | Yes |
| Is the Brawler a solo class? | No. Going alone should be very hard. Aim for 2 recruits in Act 1, 4 in Act 2, 6 in Act 3 |
| If your hero dies, is the run over? | Yes |
| How do you get soul back? | Resting, certain merchants, and a few other ways |
| Do you start with a companion? | No. Classes start with other advantages, such as gold |
| Do you see the enemies before placing? | Yes |
| Is a rest the only way to get stamina back? | No. Food refills stamina, and you're meant to eat after every fight. Concentrate ends your turn |
| What does an encounter drop? | Gold, XP for the party, a chance at a consumable, and gear rolls. Special fights always drop gear |
| How many units act each turn? | All of them. The hero gets 3 actions, most recruits and enemies 1. Then the enemy goes |
| Do you know the boss from move one? | Yes, and you start in its region's central town |
| If you start next to the boss, why leave? | Other towns hold the answer to this boss |
| How does healing work? | Resting in a central town, for time. Healing during fights is still open |

These carry [kaif] in the wiki: from Kaif, not final. Say "lock it" for any you want settled, and they become [locked].

## Parked until Act 1 works

- Acts 2 and 3, and the final boss.
- Story mode, quick runs and multiplayer. One mode for now, save at any point, and decide on multiplayer before the real game code starts.
- Is the world a program?
- What carries over between runs? Is there a home base?
- Which creatures need new names and shapes?

## Smaller details for later

- Does resting refill stamina too?
- How many moves does a unit start with, and how many slots can it reach?
- Who is building it?
