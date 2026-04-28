import { ActionType } from "../src/game/elements/Utilities";
import { Ability } from "../src/game/elements/Ability";
import { Backpack } from "../src/game/elements/Backpack";

describe("Backpack Class", () => {
    const abilityRevive: Ability = new Ability(ActionType.Revive);
    abilityRevive.setAvailable(false);
    const abilitySwap: Ability = new Ability(ActionType.Swap);
    const abilityRenew: Ability = new Ability(ActionType.Renew);
    abilityRenew.setAvailable(false);

    // Revive is expired, Swap is available, Renew is expired

    test("(1 pts) Create Instance - getters", () => {
        const abilities = [abilityRevive, abilitySwap];
        const backpack = new Backpack(abilities);
        expect(backpack).toBeInstanceOf(Backpack);
        expect(backpack.getAbilities()).toBe(abilities);
    });

    test("(1 pts) setter", () => {
        const abilities = [abilityRevive, abilityRenew];
        const backpack = new Backpack([]);
        backpack.setAbilities(abilities);
        expect(backpack.getAbilities()).toBe(abilities);
    });

    test("(1 pts) renew method", () => {
        // Revive is expired, Swap is available, Renew is expired
        const abilities = [abilityRevive, abilitySwap, abilityRenew];
        const backpack = new Backpack(abilities);
        expect(backpack.getAbilities()[0].isAvailable()).toBe(false);
        expect(backpack.getAbilities()[1].isAvailable()).toBe(true);
        expect(backpack.getAbilities()[2].isAvailable()).toBe(false);
        backpack.renew();
        expect(backpack.getAbilities()[0].isAvailable()).toBe(true);
        expect(backpack.getAbilities()[1].isAvailable()).toBe(true);
        expect(backpack.getAbilities()[2].isAvailable()).toBe(true);
    });

    test("(1 pts) hasUsableAbility", () => {
        const abilities = [
            new Ability(ActionType.Revive),
            new Ability(ActionType.Renew),
            new Ability(ActionType.Revive),
            new Ability(ActionType.Swap),
        ];

        abilities[0].setAvailable(false);
        abilities[3].setAvailable(false);

        const backpack = new Backpack(abilities);
        expect(backpack.hasUsableAbility(ActionType.Revive)).toBe(true);
        expect(backpack.hasUsableAbility(ActionType.Renew)).toBe(true);
        expect(backpack.hasUsableAbility(ActionType.Swap)).toBe(false);
    });

    test("(1 pts) changeAvailable", () => {
        const abilities = [
            new Ability(ActionType.Revive),
            new Ability(ActionType.Renew),
            new Ability(ActionType.Revive),
            new Ability(ActionType.Swap),
        ];

        abilities[0].setAvailable(false);
        abilities[3].setAvailable(false);
        const backpack = new Backpack(abilities);
        // Revive is expired, Renew is available, Revive is available, Swap is expired
        backpack.changeAvailable(ActionType.Revive, false);
        // 3rd element should get updated to false
        expect(backpack.getAbilities()[0].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[1].isAvailable()).toEqual(true);
        expect(backpack.getAbilities()[2].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[3].isAvailable()).toEqual(false);

        // NOW
        // Revive is expired, Renew is available, Revive is expired, Swap is expired
        backpack.changeAvailable(ActionType.Renew, false);
        // second element should get updated to false
        expect(backpack.getAbilities()[0].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[1].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[2].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[3].isAvailable()).toEqual(false);

        // Revive is expired, Renew is expired, Revive is expired, Swap is expired
        backpack.changeAvailable(ActionType.Swap, false);
        // no elements should get updated to false
        expect(backpack.getAbilities()[0].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[1].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[2].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[3].isAvailable()).toEqual(false);

        // Revive is expired, Renew is expired, Revive is expired, Swap is expired
        backpack.changeAvailable(ActionType.Revive, true);
        // first element should get updated to true
        expect(backpack.getAbilities()[0].isAvailable()).toEqual(true);
        expect(backpack.getAbilities()[1].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[2].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[3].isAvailable()).toEqual(false);

        // Revive is available, Renew is expired, Revive is expired, Swap is expired
        backpack.changeAvailable(ActionType.Swap, true);
        // last element should get updated to true
        expect(backpack.getAbilities()[0].isAvailable()).toEqual(true);
        expect(backpack.getAbilities()[1].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[2].isAvailable()).toEqual(false);
        expect(backpack.getAbilities()[3].isAvailable()).toEqual(true);
    });

    test("(1 pts) empty backpack", () => {
        const abilities = [abilityRevive, abilitySwap, abilityRenew];
        const backpack = new Backpack(abilities);
        backpack.emptyBackpack();
        expect(backpack.getAbilities().length).toEqual(0);
    });

    test("(1 pts) clone", () => {
        const abilities = [
            new Ability(ActionType.Revive),
            new Ability(ActionType.Renew),
            new Ability(ActionType.Revive),
            new Ability(ActionType.Swap),
        ];
        abilities[0].setAvailable(false);
        abilities[3].setAvailable(false);

        const backpack = new Backpack(abilities);
        const copyBP = backpack.clone();
        expect(copyBP).not.toBe(backpack);
        expect(copyBP.getAbilities()).not.toBe(backpack.getAbilities());

        expect(backpack.getAbilities()[0].isAvailable()).toBe(
            copyBP.getAbilities()[0].isAvailable(),
        );

        expect(backpack.getAbilities()[0].getDescription()).toBe(
            copyBP.getAbilities()[0].getDescription(),
        );

        expect(backpack.getAbilities()[1].isAvailable()).toBe(
            copyBP.getAbilities()[1].isAvailable(),
        );
        expect(backpack.getAbilities()[1].getDescription()).toBe(
            copyBP.getAbilities()[1].getDescription(),
        );

        expect(backpack.getAbilities()[2].isAvailable()).toBe(
            copyBP.getAbilities()[2].isAvailable(),
        );

        expect(backpack.getAbilities()[2].getDescription()).toBe(
            copyBP.getAbilities()[2].getDescription(),
        );
    });

    // HONORS - create test for equals
    test("(1 pts) equals", () => {
        const backpack1 = new Backpack([
            abilityRevive,
            abilitySwap,
            abilityRenew,
        ]);
        const backpack2 = new Backpack([
            abilityRevive,
            abilitySwap,
            abilityRenew,
        ]);
        const backpack3 = new Backpack([abilityRenew]);
        expect(backpack1.equals(backpack2)).toBe(true);
        expect(backpack3.equals(backpack2)).toBe(false);
    });

    test("(1 pts) toString", () => {
        const abilities = [
            new Ability(ActionType.Revive),
            new Ability(ActionType.Renew),
            new Ability(ActionType.Revive),
            new Ability(ActionType.Swap),
        ];
        abilities[0].setAvailable(false);
        abilities[3].setAvailable(false);

        const backpack1 = new Backpack(abilities);

        expect(backpack1.toString()).toEqual(
            "[ Revive:expired Renew:ready Revive:ready Swap:expired ]",
        );
    });
});
