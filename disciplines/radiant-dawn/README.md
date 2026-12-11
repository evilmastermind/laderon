# Radiant Dawn

[Disciplines](../../README.md#disciplines) · [Discipline Rules](#discipline-rules)

Heal allies, expose enemies, and shape the battlefield with sunlight.

## Class Proficiencies

- **Saving Throws.** Charisma and Wisdom.
- **Skills.** Choose two from Insight, Medicine, Performance, Persuasion, and Religion.

See [Discipline Classes](../../rules/Initiation.md#discipline-classes) for Hit Points, equipment, and class features.

## Associated Ability

**Charisma.** Your force of presence gives your healing, commands, and weapons of light the same authority.

## Favored Weapons

You can use your **Charisma modifier** instead of the usual modifier for both attack and damage rolls with these weapons.

Flail, Glaive, Halberd, Light Hammer, Longbow, Maul, Pike, Shortbow, Warhammer.

## Maneuver Recovery

When you use [Discipline Recovery](../../rules/Initiation.md#maneuver-recovery), recover maneuvers using the shared rules and gain the following benefit.

**Kindle Hope.** Steady an ally with reassuring words and sunlight. One ally within 30 feet gains Temporary Hit Points equal to your Proficiency Bonus + initiation modifier, minimum one, lasting until the start of your next turn.

**Related skills.** Medicine and Persuasion.

## Discipline Rules

### Starting Benefits and Restrictions

These rules apply when you acquire this discipline. Benefits with a stated condition apply only while that condition is met.

All Radiant Dawn techniques are Magical.

#### Essence

Essence points strengthen the **Essence** effect listed in a technique. Assigning points to a technique is called **investing Essence** in it. A technique can be used without investing any Essence; it then has only its normal effect.

- **Your pool.** Count the Radiant Dawn maneuvers and stances you know. Your total Essence equals that count or the highest tier among those techniques, whichever is lower.
- **Investing and moving points.** As a Bonus Action, assign or move any unbound Essence points among your prepared maneuvers and known stances that have an Essence effect. Unbound points are those not locked in an expended maneuver. Each point can be invested in only one technique at a time. Unassigned points are also available to invest.
- **Bound points.** When you expend a maneuver, the points invested in it become bound. They remain invested in that maneuver and cannot be moved elsewhere until you recover it, even if the maneuver failed or its effect has ended. Recovering the maneuver makes those points available to move again with the usual Bonus Action.
- **When to count invested points.** A maneuver uses the number of points invested when you initiate it. Moving Essence later does not change that use of the maneuver. A stance uses its current investment, so its Essence benefit changes when you move points into or out of it.

The maximum investment in any one technique depends on your initiator level:

| Initiator level | Maximum Essence per technique |
| --- | ---: |
| 1–5 | 1 |
| 6–11 | 2 |
| 12–17 | 3 |
| 18–20 | 4 |

For example, if you know seven Radiant Dawn techniques and the highest is tier 2, you have **2 Essence points**. At initiator level 3, you can invest at most 1 point in each technique. If you invest 1 point in Curate's Strike and then use it, that point stays bound to Curate's Strike until you recover the maneuver.

#### Sun's Gleam

When a Strike with an Essence effect lets you make a ranged weapon attack, you may replace that attack with **Sun's Gleam**, a ray of force. You do not need to invest Essence to use this option.

- **Attack roll.** Make a ranged attack with Advantage, adding your Proficiency Bonus and your choice of Strength or Dexterity modifier.
- **Range.** The target must be within your Dawn Reach.
- **Damage.** On a hit, deal 1d6 + your initiation modifier Force damage in place of the weapon attack's normal damage. Apply the Strike's other effects as usual, including any extra damage or healing it grants.
- **Hands and gentle damage.** This attack requires no free hand. You may choose to deal [Gentle Damage](#gentle-damage) with it.

### Technique Reference

These entries explain terms used by techniques. They apply only when a technique or rule calls for them; they do not grant additional abilities or let you use techniques you have not learned.

For Decree of Torment, see [Guardian Control](../eternal-guardian/README.md#discipline-rules).

#### Dawn Reach

Your **Dawn Reach** is **25 feet + 5 feet for every two initiator levels**, rounding down when dividing your level by two. For example, it is 25 feet at level 1, 30 feet at level 3, and 35 feet at level 4.

This is the range used by techniques that refer to Dawn Reach. It does not increase your weapon's normal reach or range unless a technique says it does.

#### Healing pools

A **healing pool** is the total number of Hit Points a technique lets you restore, not an amount for each recipient. Add any healing granted by invested Essence, then divide the total among the recipients allowed by the technique. You choose the amounts, and may give the entire pool to one eligible recipient.

Each recipient regains only the Hit Points you allocate to it. The total pool cannot be less than 0. If a technique gives you a choice between healing and another benefit, you receive only the benefit you choose unless it explicitly grants both.

#### Gentle Damage

Gentle Damage reduces Hit Points as usual, with these exceptions:

- If it would reduce a creature to 0 Hit Points, that creature instead has **1 Hit Point** and the **Unconscious** condition. The condition ends when it regains any Hit Points or a creature uses an Action to wake it.
- A creature that cannot be knocked Unconscious takes **half damage** instead.

#### Purifying Save

A Purifying Save gives an ally an immediate extra saving throw against **one ongoing effect**. The ally spends no Action or Reaction to make this save.

Choose an effect that meets both of these requirements:

- The ally has made, or could normally make, a saving throw against it.
- The effect allows repeated saving throws, or its duration is measured in rounds.

The ally makes the save immediately, using the **same ability and DC as the original effect**, rather than your maneuver save DC. It does not need to wait for the effect's normal saving throw timing.

On a success, the chosen effect ends on that ally. On a failure, the effect continues without any additional consequence from this extra save. A Purifying Save does not allow an ally to remove an effect that never permits it a saving throw.

#### Armaments

When a technique such as [Armaments of the Empire](armaments-of-the-empire.md) empowers weapons, choose one property for each empowered weapon. These level thresholds determine the available properties; they do not grant the ability to empower a weapon on their own. An empowered weapon's attacks count as magical. From initiator level 1 choose +1 to attack and damage, 1d4 extra Radiant damage on a hit, or return to the wielder immediately after a Thrown attack. From level 10 you may instead choose +2 to attack and damage, or 2d6 extra Acid, Cold, Fire, Lightning, or Radiant damage on a hit. From level 15 you may instead choose +3 to attack and damage or 3d6 extra damage of one of those types. From level 20 these last options improve to +4 and 4d6 respectively. A numerical bonus does not stack with a similar bonus the weapon already has.

#### Sunlight Shield

These panels are created by [Stance of the Sunlight Shield](stance-of-the-sunlight-shield.md), not by acquiring the discipline. A shield is an immobile floating panel up to 10 feet square and 1 inch thick, at any angle. It can support weight and gives Total Cover unless an attack or spell can destroy it. It has 1 Hit Point, AC 10, and a damage threshold equal to your initiator level + initiation modifier (minimum 0), which is subtracted from damage that hits the panel. A hit that destroys it passes through with any remaining damage against its original target if the attack roll also hits that target. The shield otherwise follows Wall of Force for what can pass through it. When entering the stance, designate any allies whose effects pass through your shields unhindered.

## Tier 1

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Dismiss](dismiss.md) | Strike | On a hit, a failed Dexterity save knocks the target Prone and pushes it away. |
| [Staunching Strike](staunching-strike.md) | Strike | On a hit, divide healing among yourself and nearby allies. Invest Essence to enlarge the pool. |
| [Bolster](bolster.md) | Counter | When an ally is hit, reduce its incoming damage for 1 round, including the triggering hit. |
| [Decree of Mercy](decree-of-mercy.md) | Counter | When a creature takes an Action or Bonus Action within your Dawn Reach, the next damaging effect it produces deals Gentle Damage to every recipient instead of its normal damage. Apply this to the triggering effect if it deals damage. |
| [Spoils of War](spoils-of-war.md) | Stance | Once per round for each ally within your Dawn Reach, when that ally hits with an attack it regains 3 Hit Points. At initiator level 5 add your initiation modifier to the healing. At level 10 add twice your initiation modifier instead. |
| [The Caged Sun](the-caged-sun.md) | Stance | Redirect your healing inward. Gain 50% more healing and turn excess into Temporary Hit Points. |

## Tier 2

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Curate's Strike](curates-strike.md) | Strike | On a hit, choose either to divide healing equal to twice your initiation modifier among yourself and allies within your Dawn Reach, or give one ally in that range a Purifying Save. Essence adds 4 healing per point to the healing option. |
| [Decree of Torment](decree-of-torment.md) | Strike | Brand a target so allies can spend the brands to disarm, move, or otherwise control it while attacking. |
| [Expose Weakness](expose-weakness.md) | Boost | On a hit it deals no damage and attack rolls against the target have Advantage until the end of its next turn. |
| [Healer's Bane](healers-bane.md) | Counter | Steal an enemy’s healing to redistribute it to allies and damage the intended recipients. |
| [Witness to Glory](witness-to-glory.md) | Counter | Boost an ally’s Initiative after rolls are revealed and grant it Temporary Hit Points. |

## Tier 3

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Disrupt Essence](disrupt-essence.md) | Strike | On a hit, the target must succeed on a Wisdom saving throw or lose access to one feature you know it has for a number of rounds equal to your initiation modifier. Choose a nonspell activated ability, a special sense, or one nonwalking Speed. |
| [Lifeburst Strike](lifeburst-strike.md) | Strike | On a hit, add 1d6 damage of the attack's type, then choose either to divide healing equal to three times your initiation modifier among yourself and allies within your Dawn Reach, or give one ally in that range a Purifying Save. Essence adds 5 healing per point to the healing option. |
| [Decree of Death](decree-of-death.md) | Boost | A damage-free hit marks a creature. The next damaging attack from you or an ally deals 50% more damage. |
| [Armaments of the Empire](armaments-of-the-empire.md) | Stance | Empower several nearby weapons with selectable magical properties. |

## Tier 4

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Shatter Spell](shatter-spell.md) | Strike | Dispel spells and remove curses with a successful attack or a willing target’s touch. |
| [Lifeburst Imbuement](lifeburst-imbuement.md) | Boost | Choose yourself or one ally within your Dawn Reach. The next time it hits with an attack before the end of its next turn, the hit adds 2d6 damage of the attack’s type. When it hits, use the healing pool. |
| [Sunstroke](sunstroke.md) | Boost | Extend an ally’s next weapon attack to extreme range. Essence can turn it into an area attack. |
| [Decree of Silence](decree-of-silence.md) | Counter | Make a nearby caster save or lose its spell, using your weapon damage roll to set the DC. |

## Tier 5

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Divide and Conquer](divide-and-conquer.md) | Strike | Deal +3d6 and create an effigy that transfers attacks and effects back to the struck target. |
| [Decree of Purity](decree-of-purity.md) | Boost | Choose one ally within your Dawn Reach and give it a Purifying Save with a bonus equal to your initiation modifier (minimum +2). You may also use the healing pool. Divide 5 times your initiation modifier Hit Points of healing among yourself and any allies in your Dawn Reach. |
| [Noblesse Oblige](noblesse-oblige.md) | Counter | When an ally within your Dawn Reach would die or be destroyed, set its Hit Points to 1 instead. Then you may make one weapon attack against an enemy. On a hit, add 3d6 damage of the attack’s type and the ally regains Hit Points equal to the damage dealt. |
| [Stance of the Sunlight Shield](stance-of-the-sunlight-shield.md) | Stance | Create one Sunlight Shield when you enter. Once per round on your turn you can create another without an action. You can maintain up to your initiation modifier shields (minimum one). |

## Tier 6

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Karmic Strike](karmic-strike.md) | Strike | Deal +4d6 and heal allies. Brand the target so its victims can halve incoming damage and reflect some back. |
| [Path of the Sun](path-of-the-sun.md) | Strike | Lay down a line of sunlight that damages and can blind foes while letting allies move through for free. |
| [Decree of Freedom](decree-of-freedom.md) | Boost | Let a willing creature move and attack despite hindrances such as paralysis, webs, or Slow. |
| [King's Castle](kings-castle.md) | Counter | Teleport a willing ally to take your hit, fortify it, and let it counterattack. |
| [Battle Against the Sun](battle-against-the-sun.md) | Stance | Shine like Daylight and create a line each round that damages enemies and heals allies. |

## Tier 7

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Harsh Light of Day](harsh-light-of-day.md) | Strike | Seek hidden enemies, ignore illusory defenses, and end effects that conceal or change the target’s form. |
| [Awaken the Sleeper](awaken-the-sleeper.md) | Boost | Choose one ally within your Dawn Reach. Until the end of its next turn, it can initiate one maneuver of tier 6 or lower that you know as though it knew and had prepared it. It can use your initiator level and initiation modifier. |
| [Push the Advantage](push-the-advantage.md) | Counter | When you or an ally within your Dawn Reach reduces an enemy to 0 Hit Points, that character may immediately take one Action without spending a Reaction. Divide 7 times your initiation modifier Hit Points of healing among yourself and any allies in your Dawn Reach. |

## Tier 8

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Tyrant's End](tyrants-end.md) | Strike | Deal +6d6, strip damage defenses, and potentially make the target Vulnerable to all damage. |
| [Decree of Vengeance](decree-of-vengeance.md) | Counter | After an ally is attacked, grant a nearby ally a retaliatory attack or Strike and distribute healing. |
| [Sun's Zenith](suns-zenith.md) | Stance | Replace invested Essence with an effective investment that grows as you expend maneuvers. |

## Tier 9

| Maneuver | Type | Summary |
| --- | --- | --- |
| [Judgement Day](judgement-day.md) | Strike | Deal 50 Radiant damage to enemies, heal allies for 50, and revive allies who died since sunrise. |
