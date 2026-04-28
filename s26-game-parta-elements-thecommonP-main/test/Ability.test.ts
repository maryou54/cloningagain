import { ActionType } from "../src/game/elements/Utilities";
import { Ability } from "../src/game/elements/Ability";

describe("Ability Class", () => {
    test("(1 pts) Create Instance & getters", () => {
        const ability = new Ability(ActionType.Spawn);
        expect(ability).toBeInstanceOf(Ability);
        expect(ability.getDescription()).toEqual(ActionType.Spawn);
        expect(ability.isAvailable()).toEqual(true);
    });

    const abilitySpawn = new Ability(ActionType.Spawn);

    test("(1 pts) setter", () => {
        expect(abilitySpawn).toBeInstanceOf(Ability);
        expect(abilitySpawn.isAvailable()).toEqual(true);
        abilitySpawn.setAvailable(false);
        expect(abilitySpawn.isAvailable()).toEqual(false);
    });

    test("(1 pts) clone", () => {
        const abilityRenew = new Ability(ActionType.Renew);
        abilityRenew.setAvailable(false);
        const copyRenew = abilityRenew.clone();
        expect(abilityRenew).not.toBe(copyRenew);
        // clone should copy the available field of the cloned object
        expect(copyRenew.isAvailable()).toEqual(false);
        expect(copyRenew.getDescription()).toEqual(ActionType.Renew);
    });

    test("(1 pts) equals", () => {
        const ability1 = new Ability(ActionType.Renew);
        const ability2 = new Ability(ActionType.Renew);
        ability2.setAvailable(false);
        const ability3 = new Ability(ActionType.Swap);

        expect(ability1.equals(ability2)).toBe(true);
        expect(ability2.equals(ability3)).toBe(false);
    });

    test("(1 pts) toString", () => {
        const abilityRenew = new Ability(ActionType.Renew);
        abilityRenew.setAvailable(false);
        const abilitySwap = new Ability(ActionType.Swap);
        expect(abilityRenew.toString()).toEqual("Renew:expired");
        expect(abilitySwap.toString()).toEqual("Swap:ready");
    });
});
