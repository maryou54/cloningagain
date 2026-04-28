import { Ability } from "../src/game/elements/Ability";
import { Backpack } from "../src/game/elements/Backpack";
import { Piece } from "../src/game/elements/Piece";

import { PieceMinion } from "../src/game/elements/PieceMinion";
import { ActionType, MinionKind } from "../src/game/elements/Utilities";

describe("Piece Minion", () => {
    // Minion backpack
    // Spawn - available, Revive - available
    const backpackMin = new Backpack([
        new Ability(ActionType.Spawn),
        new Ability(ActionType.Revive),
    ]);
    const aMinion: PieceMinion = new PieceMinion("M", "Red", backpackMin, true);

    test("(1 pts) Piece instances", () => {
        expect(aMinion).toBeInstanceOf(Piece);
        expect(aMinion).toBeInstanceOf(PieceMinion);
        expect(aMinion.getKind()).toEqual(MinionKind.Friendly);
    });

    test("(1 pts) Piece - speak", () => {
        expect(aMinion.speak()).toEqual("Bello!");
    });

    test("(1 pts) PieceMinion allowableActions", () => {
        // aMinion can move and recruit as permanent abilities
        // and it backpack has
        // Spawn - available, Revive - available
        expect(aMinion.allowableAction(ActionType.Move)).toEqual(true);
        expect(aMinion.allowableAction(ActionType.Recruit)).toEqual(true);
        expect(aMinion.allowableAction(ActionType.Swap)).toEqual(false);
        expect(aMinion.allowableAction(ActionType.Attack)).toEqual(false);
        expect(aMinion.allowableAction(ActionType.Spawn)).toEqual(true);
        expect(aMinion.allowableAction(ActionType.Renew)).toEqual(false);
        expect(aMinion.allowableAction(ActionType.Revive)).toEqual(true);
    });

    test("(1 pts) PieceMinion updateAction & change to evil", () => {
        let bMinion: PieceMinion = new PieceMinion(
            "M",
            "Red",
            backpackMin,
            true,
        );
        bMinion.updateAction(ActionType.Recruit);
        bMinion.updateAction(ActionType.Recruit);

        expect(bMinion.getNumRecruits()).toEqual(2);
        expect(bMinion.getKind()).toEqual(MinionKind.Friendly);

        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Spawn)).toBe(
            true,
        );
        bMinion.updateAction(ActionType.Spawn);
        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Spawn)).toBe(
            false,
        );

        bMinion.getBackpack().changeAvailable(ActionType.Spawn, true);
        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Spawn)).toBe(
            true,
        );

        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Revive)).toBe(
            true,
        );
        bMinion.updateAction(ActionType.Revive);
        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Revive)).toBe(
            false,
        );

        expect(bMinion.getBackpack().hasUsableAbility(ActionType.Renew)).toBe(
            false,
        );

        //bMinion should be evil after this recruit
        bMinion.updateAction(ActionType.Recruit);
        expect(bMinion.getKind()).toEqual(MinionKind.Evil);
        expect(bMinion.speak()).toEqual("Grrr!");
        expect(bMinion.getSymbol()).toEqual("E");
        expect(bMinion.getNumRecruits()).toEqual(3);
        expect(bMinion.allowableAction(ActionType.Recruit)).toBe(false);
        expect(bMinion.allowableAction(ActionType.Attack)).toBe(true);
        expect(bMinion.allowableAction(ActionType.Move)).toBe(true);
    });

    test("(1 pts) Minion Piece spawn", () => {
        let aBackpack: Backpack = new Backpack([new Ability(ActionType.Spawn)]);
        let aMinion: PieceMinion = new PieceMinion(
            "M",
            "Green",
            aBackpack,
            true,
        );

        let copy: PieceMinion = aMinion.spawn();

        expect(copy.getSymbol()).toEqual("M");
        expect(copy.getTeamColor()).toEqual("Green");
        expect(copy.getNumRecruits()).toEqual(aMinion.getNumRecruits());
        expect(copy.getKind()).toEqual(MinionKind.Friendly);

        expect(copy.getBackpack()).not.toBe(aMinion.getBackpack());
        expect(copy.allowableAction(ActionType.Move)).toEqual(true);
        expect(copy.allowableAction(ActionType.Attack)).toEqual(false);
        expect(copy.allowableAction(ActionType.Recruit)).toEqual(true);
        expect(copy.allowableAction(ActionType.Revive)).toEqual(false);
        expect(copy.allowableAction(ActionType.Renew)).toEqual(false);
        expect(copy.allowableAction(ActionType.Swap)).toEqual(false);
        expect(copy.allowableAction(ActionType.Spawn)).toEqual(true);
        expect(copy.isActive()).toEqual(true);

        // evil minion spawn
        aMinion.increaseNumRecruits();
        aMinion.increaseNumRecruits();
        expect(aMinion.getKind()).toEqual(MinionKind.Friendly);
        aMinion.increaseNumRecruits();
        expect(aMinion.getKind()).toEqual(MinionKind.Evil);

        aMinion.getBackpack().changeAvailable(ActionType.Spawn, true);
        let copyEvil: PieceMinion = aMinion.spawn();
        expect(copyEvil.getSymbol()).toEqual("E");
        expect(copyEvil.getKind()).toEqual(MinionKind.Evil);
        expect(copyEvil.getNumRecruits()).toEqual(aMinion.getNumRecruits());
    });
});
