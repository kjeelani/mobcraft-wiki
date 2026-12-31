# Chat 3: Mechanics framework

Kaif's typed messages, word for word. If a wiki page and this page disagree about what was said, this page wins.

This chat picks up Kaif's proposal at the end of [Chat 2](#sources), message 26: map out one nation, then two starting classes, then the boss, then recruits. The aim is to agree what to decide, and in what order, before deciding values.

**What Claude did, messages 27 to 40**

- Proposed an order for deciding the mechanics, with a template for each step: [Testing the mechanics](#test-framework).
- Wrote up the Brawler ([Classes](#classes)) and the first three Flower Fields encounters ([Flower Fields](#flower-fields)).
- Ran the numbers on a solo Brawler against those encounters, then again after the 25% pass: [Balancing scratchpad](#balancing).
- Moved time to 72 hours, the hero to 3 actions a turn, and poison to the new formula, across the gameplay pages.
- Added drop tables and food to [Loop per run](#run-loop).
- Changed the runbook: answer first, then log; and log a session as all of the person's messages plus a summary like this one.

## Message 27

wdym by test 1

## Message 28

ok sure. i feel like you are not asking the important questions. For example, what ability deos the brawler start with, how many moves, what are the moves, what are some tests enemies, what are their abilities and moves, what is their turn cycle

## Message 31

1) so the first class for the player is the brawler. He starts with a leather armour relic that gives him 10% physical resistance. just for the brawler, there will be a special type of blacksmith merchant at each plaza that can provide unique replacement to his armour relic. I am balancing the game around 90 HP, a bit more than slay the spier. but because there are resistances and different types of attacks, it is not going to be a full correlation. the brawler starts at 100 HP. He also has a passive ability called Survivor which gives him 50% physical attack damage when there are no other recruits on the field (might need to balance if its OP but that's the idea). He is dressed in leather armour with a shield and spear. He has 4 moves: Defend, Bash, Thrust, Persist. Defend blocks for 10, Bash does 12 damage to the enemy in the frontline and makes them Vunerable I for 2 turns (they take 33% more damage) (the way statuses work is that it will be an icon with superscript notation for turns left, and subscript roman numeral notation for potency), thrust does 16 damage to a frontline enemy and 8 to an enemy right behind it. So the idea here is lets say the grid from left to right on the enmy side is columns 1 2 3 and rows A B C. If enemy is on A1 and A2, the the thrust hits both, but the bash cannot hit the A2 enemy. If A1 and B3 for example, because no one is in front of the B3 enemy, the bralwer can still bash the B3 guy. but if it was B2 B3 only thrust could hit the B3 guy if that makes sense. Concentrate gains 20 stamina and adds 2 permanent Dexterity (any block gets a +2 additition). FYI persist takes no stamina. The brawler comes with 100 max stamina. Bash takes 7 stamina, thrust takes 15, and Defend takes 5. Stamina carries over on every fight so you may have to persist. most other characters dont have a move that allows them to do this, so you can potentially get soft locked if you dont have food with other characters. The brawler starts off with 100 gold. The brawler gets 3 turns a round. The brawler's skill tree i can dive into later, but the class identity can spec into rallying troops and berserking, drawing aggro and gaining more resistance, or you can spec into a more niche solo build where you get bonuses for hoarding more relics and more turns the less recruits there are, or focus on bleeding and vunerable strategies to set up for massive finishers. the brawler's weakness is AOE and sustain, it doesn't have any healing moves and struggles against ranged enemies. The brawler also has no magic resistance (although he can gain resistance through teh skill tree), but has pretty high soul constitution of 100 as well. The brawler has 0 mana. Typically all players get 3 moves at the start, but most recruits and enemies only do one action per turn (there are exceptions). Eating food or playing a consumable does take up a specific character's turn, but eating can be done outside of combat. for the hero that depends on the class or skill tree if it can use soul moves. 

lets design encounters rather than enemies. lets focus on a regiuon with the Zombie Kingdom, which I will call the Flower Fields, which contain dangerous mutated foliage that can take control of zombies or even gain forms of its own. However it is so enticing because harvesting these plants, especially rare ones, have parts that are valueable. Each farming spot you can typically (unless a quest takes you here) "roll" (i have to think in-lore what u are doing) for an encoutner up to 3 times before it gets exhausted for a day. Lets say to keep things simple you have 72 hours (+ 6 for Dominion I buffer, and + 12 for Dominion II buffer). To challenge the boss, it become available after the second day (48 hours) and you have to be in the "plaza" of the region. each new run there is one of 3 bosses, and the region that boss is in is where you spawn in (within the plaza). Lets say this Flower Fields is 2 hours from the Plaza. Lets say on avg from one plaza to another is about 8 hours, so you realistically will only be able to focus heavily on one region with some surrounding areas of other regions (that region CAN be a different region thant he one you started with ebcause you can start at T=0, perform some actions like purchasing,e sepcially the alechmist which has a starter relic Midas' Compass that lets you start with 150 extra gold and earn 25% more gold at all encounters.

Anyhow each farming region besides special encounters due to quests will have a pool of 4 easy fights and 2 hard fights. until exhausted, you are guarenteed 2 easy fights and then the rest will be hard fights

For this farming spot I will show two easy and one hard for now:
1) Infested Zombies (Infested Zombie Brawler, Infested Zombie Lobber)
A trio of 3 zombies in a wedge / L shape (where two are in the front and one is behind). The two in front have 30 HP, the one in the back has 20 HP. The two in the front have a cycle of 3 moves, but start at a random point in the cycle. Tackle -> 8 damage / Leech -> 4 damage heal as much as damage / Photosynthesize -> 2 strength (+2 raw attack) heal 6. The back one cycles between two, Spore Lob -> 6 damage + (if not fully blocked) 3 Poison I for 2 turns. How poison works as a formula (this might contradict whats alr ther but i think this works better) is every turn you take  base * (1 + (turn - 1) * level * 0.5) in a manner where if poison stacks of the same tier then it simply gets added on. so lets take 3 Poison II for 3 turns. turn 1 it shows as 3P(3,II). on turn 2 lets say i apply 3 poision I for 3 turns it shows as 6P(2,II) and 3P(3,I). Finally on turn 3 i apply the same debuff as turn 1, it actually becomes 12P(4,II) and 4.5P(2,I). Hopefully that makes sense. And the seocnd move is the same photosynthesize move. Oh and sorry we can think about stamina too as this only uses stamina. photosynthesize also restores 10 stamina, and the other moves each take 10 stamina and they each get one move a turn and they each have 40 stamina. if htey cannot perform a move they will always photosynthesize
2) Burrowed Flesheater. Think of this as 4 flesheater vines on the corners of the grid with a burrowed enemy with 25 block in the center and 20 HP. The vines each have 6 HP. The vines have a shared stamina pool when they make a move, and the flesheater has 100 stamina. The vines have two position dependent moves. If the vines are front lining, they vine crush, which in the horzintonal line i.e if on A thne A1->3 deal 8 damage. If on the back they will cycle between disarmwhich is 4 damage attack that applies 1 turn of vunerable. the front vines always go first and the back vines priortize their lane or the nearest enemy from its lane. the other one the back one cycles to is vine whip which is a vertical i.e ABC,1 on the frontline 8 damage. each attack takes 10 stamina. The flesheater while burrowed will cycle between spawning two new vines and recycle, which is where it will kill off 2 of its vines and gain 50 additional max stamina. When unburrowed, it only has one move, FEED, which is a 50 stamina move (unless it cant, then it will focus on the vine spawn and recycle strat until it can FEED). This deals 30 damage and restores all of its HP. 
3) [Hard] Nectar Collectors (Two Beekeepers and one Zombie Brute, zombie brute takes up 2x2 grid with beekeepers behind him). Zombie Brute has 80 HP, and cycles between the following: two cycles of Wind Up (gain 75% additive power on your next attack) followed by Massive Smash! that hits a 2x2 area for 14 (35 with the windup), then one cycle of windup and a Bonking (deal 5 damage 3 times). btw damage always rounds down so it becomes 7 * 3 damage to a single frontline enemy. The beekeepers each have 15 HP. Each round they will spawn a bee (and if they cannot they will use their other move). The bee cycles between two moves (unless it doesn't ahve stamina then it does nothing unless the beekeeper uses honey). each move the bee makes costs 10 stamina and a bee has 40 stamina. each move the brute makes costs 10 stamina but he has 100, and if he runs out he also has the move persist that he ONLY uses if he runs out of stamina. the beekeper does not have anys tamina restrictions, what honeycomb ritual does is give all bees + 2 strength and 20 stamina. and i lied it switches between spawning a bee twice and doing honeycomb ritual (unless it cant spawn  a bee then it always does honey). Bees have 4 HP and since they can fly they can hit any target. they have three moves they cycle between, headbutt which does 4 damage, vicious sting which does 4*2 damage and applies Weak I for 1 turn (20% damage reduciton) but then the bee dies. final move is empowering sting, which does 4x2 damage to the brute, but gives the brute 4 strength, and dies. in any type of raw and percentage based calculations, raw is always applied before percentage, which makes turn 5 of the brute if you don't face him properly potentially do (5+4+4)*1.75 damage to a single enemy(57). typically a good preparation for this fight is if you have good AOE, especially ranged. Bees also have weak soul, so (one of the recruits has this) a soul trapper build can also set up to make the bees an obsolete threat. if you cannot rush down the beekeepers befor the brute starts scaling it can be tough

does this give you insight. what clarifications do you want just from this

## Message 32

1)yes Concentrate for both that is a better name
2)sorry for the fight, and yes it stacks. so maybe for the enemies who dont block it can just be called Persist

3)yes. in his skill tree there will be moves with cooldowns but for now no

4) yes. and when i sayu start i mean start of run

5) Yes, and yes, and yes

6) percentages always add, but after all raw adds for that specific class (when i say class i mean soul and magic buffs and resistances. so how it works is that for each attack from attacker to defender for that class of move lets keep it simple as say physical lets say he has 4 strength in the fight + a relic that always gives 25% damage, but the enemy has an ability that gives 25% resistance and you deal 10 damage to his 5 block. the enemy is vunerable I for 33% and you are weak I for 20%. it becomes (10+4)*(1.25-.2+.33-.25)-5. 

Interjection, if orgot to consider one very important thing. enemies also have abilities. but its more innate to their "species". Certain more advanced creatures also may have other passive abilities or even relics they have equipped that you can loot. Zombies always have a Starvation I passive ability (certain ones like the Zombie Brute have a II) that on every succesful landed physical attack (inlcuding each multi attack) AND on death if the death was caused by a physical blow, the reciever loses 3 stamina. FOr the plant based enemies they will have chlorophyll which has them heal by 2 HP every turn. the infested zombies have both. The bees have a passive that when they die, all other bees get one strength. To tune this, we reduce each bees attack by 1 (so its 3 and 3x2)

7) just physical and magic, soul does not get affected by these

8) no it does not reach A3. No it does not reach through the beekeeper but instead does 22 damage to the brute. i want your opinions actually on based on these numebrs how you recommend tuning it such that we expect at least one rest from a skilled player (0 is very rare and usually only when u have a really strong start or a good healing build) and 2-3 rests from an average player if a rest takes 3 hours and heals 33% of every recruits HP and replinishes their mana. i ahevnt even gotten to special fights, which in a good run you are eexpected to do 1-3 usually 2, which is comparable to elite fights vs. hard fights in sts. in total i want avg run feeling like 2 rests, 6 normal encounters, 2 special encounters, and some other types of quest si havent thought of but between 2-5 with expected 3. we want to balance aroudn this. what is ur read, too easy or too hard

9) yes except for flesh eater which has block that carries over (other enemies might have this). (there is an enemy in slay the spire 2 in Act 2 that burrows and has a similar mechanic)

10) answerd u

11) two separate applications split by poison tier

12) Tick at the end of the applier's team's turn for all of the team's opponents, yes damage rounds down. resistance for now DOES NOT affect poison at all. Block DOES NOT stop it either

13) again this is for your understanding, i dotn know if it should go int he game or not yet

14) 4 possible configurations of the L shape. you should get what i mean. Spore Lob aims at the row, the furthest enemy, and then from their the closest enemy in other lanes if nothing exists
15) PS only restores, leech yes only heals damage dealt by the block, strength adds to every hit

16) yes, although we may want to tune it to be for 3 turns if its too easy. unburrow is losing 25 block, so popping it too early when u cant finish it off might make you take a lot of damage. it cannot burrow again
17) If possible, on two opposite sides of the grid, if not then 2 random spots. both fill and increase. each vine is 25 max stamina. If the flesheater dies the vines die too (we can copy the MINION status effect from slay the spire to indicat ethis)

20) sorry i am bad at math you are correct
21) yes it starts at a random step, as to not make turn 5 of the brute too insane. bee attacks similarly to the spore lob guy except he targets the frontliners of its row first then nearby
23) yes, and no the enemy turn beekeeper is to spawn the bee, s.t the next turn the bee acts
24) the one in front of it

25) no 73-78 and 79-84
26) 3 hours per encoutner im thinking. again i gave u my heuristic so come up with some balancing strategies. yes. 24 hours AFTER you beat the hard enemy.. the name for roll are you thinking to make it different per grind spot? i think that works
27) Yes

## Message 33

in the future can u first give me n answer or next steps and thend o the logging

## Message 34

dont log anything yet, but step 1 would simply be scale all hp numbers of enemies by 25%. what would that look like, what owuld that solve, and what is still missing

## Message 35

yeah lets do this, survivor is 25%, vunerable I is 25% rather than 33%, and the block also scales by 25%. i dont wan tthe vines to be at b1 because any vine that is not frontlining will have a different move set, and so 3 frontline one bckline vs. 2./2 is differnt. does that fix interactions. also the idea is that you are SUPPOSED to eat after each fight, and that if you cant burst fast enough you become "slower"

## Message 36

wait you said thrust second hit. why would the second hit hit? if no enemy is behind it just does 15

## Message 37

for the brute, because one position behind is still the brute the secodn thing hits if that makes sense. and yes you can solo the brute that way, but then the bees get overwhelming right? or do they not. have you considered that part fo the fight.

## Message 38

what? the beekeeper spawns bees every round no?  we can buff the beekeper health by a bit too, but doesnt it be first rown two bees spanw, then second round two more bees, then third round when the brute is dead 2 more bees, then one more bee cause it takes one turn to kill one beekeper (the brawler doesnt have good AOE remmeber). on top of that have u considered the weak aspect

## Message 39

ahh the 3 turns i see. ok we can go with this. we can also make concentrate say end your turn. so i havent even talked about enemy drops which i can, and yes i envision rations being dropped by certain enemies as well as gold. the idea is in slower fights you lose tempo by having to always spend one turn on concentrate after turn 3 (correct me if im worng0

## Message 40

when loggign you can concatenate myu entire user message history and then summarize your actions i think that is more efficient per session. 

1) each encounter has a drop table. the drop table always includes a range of gold, followed by a set level of overall XP you can distribute across your party, followed by rolling for consumable (25% chance to get one, which increases after every whiff, where each consumable (food, potions, etc.) roll is 50% common 35% uncommon, and 15% rare from that region) followed by rolling for specific relics found in that "farming zone" + the pool of relics if relevant SPECIFIC to the fight. "special" fights always guarentee relic drops of some kind. this is sorta similar to how slay the psire does it

3) different food items give you different amounts of stamina + effects. you can buy food at the general merchant at every plaza where the food is slightly different per region

ok i think this is enough for you to log and commit. From here lets design the last 3 encounters of flower fields + the special encounter from the quest, + what the merchant in Gravemarket contains, + how quests work
