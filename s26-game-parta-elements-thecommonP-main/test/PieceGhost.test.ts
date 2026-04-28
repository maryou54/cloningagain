import { Ability } from "../src/game/elements/Ability";
import { Backpack } from "../src/game/elements/Backpack";
import { Piece } from "../src/game/elements/Piece";
import { PieceBlueHen } from "../src/game/elements/PieceBlueHen";
import { PieceMinion } from "../src/game/elements/PieceMinion";
import { PieceGhost } from "../src/game/elements/PieceGhost";
import { ActionType } from "../src/game/elements/Utilities";

describe("Piece Ghost", () => {
    // Ghost backpack
    // Renew - available, Revive - available, Renew - available
    const backpackGhost = new Backpack([
        new Ability(ActionType.Renew),
        new Ability(ActionType.Revive),
        new Ability(ActionType.Renew),
    ]);
    const aGhost: Piece = new PieceGhost("G", "Blue", backpackGhost, true);

    describe("Piece Hierarchy", () => {
        test("(1 pts) Piece instances", () => {
            expect(aGhost).toBeInstanceOf(Piece);
            expect(aGhost).toBeInstanceOf(PieceGhost);
            expect(aGhost).not.toBeInstanceOf(PieceBlueHen);
            expect(aGhost).not.toBeInstanceOf(PieceMinion);
        });

        test("(1 pts) Piece - speak", () => {
            expect(aGhost.speak()).toEqual("Boo!");
        });

        test("(1 pts) PieceGhost allowableActions", () => {
            // aGhost can move, attack as permanent abilities
            // and its backpack has
            // Renew - available, Revive - available, Renew - available
            expect(aGhost.allowableAction(ActionType.Move)).toEqual(true);
            expect(aGhost.allowableAction(ActionType.Attack)).toEqual(true);
            expect(aGhost.allowableAction(ActionType.Recruit)).toEqual(false);
            expect(aGhost.allowableAction(ActionType.Revive)).toEqual(true);
            expect(aGhost.allowableAction(ActionType.Renew)).toEqual(true);
            expect(aGhost.allowableAction(ActionType.Swap)).toEqual(false);
            expect(aGhost.allowableAction(ActionType.Spawn)).toEqual(false);
        });

        test("(1 pts) PieceGhost updateAction", () => {
            let bGhost: PieceGhost = new PieceGhost(
                "G",
                "Red",
                backpackGhost,
                true,
            );

            bGhost.updateAction(ActionType.Attack);
            // backpack has two usable Renew abilities
            expect(
                bGhost.getBackpack().hasUsableAbility(ActionType.Renew),
            ).toBe(true);
            // use up one renew
            bGhost.updateAction(ActionType.Renew);
            // backpack still has on usable Renew
            expect(
                bGhost.getBackpack().hasUsableAbility(ActionType.Renew),
            ).toBe(true);
            // use it
            bGhost.updateAction(ActionType.Renew);
            // backpack should not have a usable Renew now
            expect(
                bGhost.getBackpack().hasUsableAbility(ActionType.Renew),
            ).toBe(false);

            // backpack has one usable Revive
            expect(
                bGhost.getBackpack().hasUsableAbility(ActionType.Revive),
            ).toBe(true);
            bGhost.updateAction(ActionType.Revive);
            expect(
                bGhost.getBackpack().hasUsableAbility(ActionType.Revive),
            ).toBe(false);
        });

        test("(1 pts) PieceGhost dormant", () => {
            let bGhost: PieceGhost = new PieceGhost(
                "G",
                "Red",
                new Backpack([
                    new Ability(ActionType.Swap),
                    new Ability(ActionType.Spawn),
                ]),
                true,
            );

            bGhost.changeDormant(true);

            expect(bGhost.isDormant()).toBe(true);
            expect(bGhost.getSymbol()).toBe("D");
            // ghost can't attack or move
            expect(bGhost.allowableAction(ActionType.Attack)).toEqual(false);
            expect(bGhost.allowableAction(ActionType.Move)).toEqual(false);
            // can use available backpack abilities
            expect(bGhost.allowableAction(ActionType.Swap)).toEqual(true);
            expect(bGhost.allowableAction(ActionType.Spawn)).toEqual(true);

            bGhost.changeDormant(true);

            expect(bGhost.isDormant()).toBe(true);
            expect(bGhost.getSymbol()).toBe("D");

            bGhost.changeDormant(false);

            expect(bGhost.isDormant()).toBe(false);
            expect(bGhost.getSymbol()).toBe("G");
            // ghost can attack and move and use backpack abilities
            expect(bGhost.allowableAction(ActionType.Attack)).toEqual(true);
            expect(bGhost.allowableAction(ActionType.Move)).toEqual(true);
            expect(bGhost.allowableAction(ActionType.Swap)).toEqual(true);
            expect(bGhost.allowableAction(ActionType.Spawn)).toEqual(true);
        });

        test("(1 pts) Piece Ghost spawn", () => {
            let aBackpack: Backpack = new Backpack([
                new Ability(ActionType.Spawn),
            ]);
            let aGhost: PieceGhost = new PieceGhost(
                "G",
                "Green",
                aBackpack,
                true,
            );

            let copy: PieceGhost = aGhost.spawn();
            expect(copy.getSymbol()).toEqual("g");
            expect(copy.getTeamColor()).toEqual("Green");
            expect(copy.getBackpack()).not.toBe(aGhost.getBackpack());
            expect(copy.allowableAction(ActionType.Move)).toEqual(true);
            expect(copy.allowableAction(ActionType.Attack)).toEqual(true);
            expect(copy.allowableAction(ActionType.Recruit)).toEqual(false);
            expect(copy.allowableAction(ActionType.Revive)).toEqual(false);
            expect(copy.allowableAction(ActionType.Renew)).toEqual(false);
            expect(copy.allowableAction(ActionType.Swap)).toEqual(false);
            expect(copy.allowableAction(ActionType.Spawn)).toEqual(true);
            expect(copy.isActive()).toEqual(true);
            expect(copy.isDormant()).toEqual(false);

            copy.changeDormant(true);
            expect(copy.getSymbol()).toEqual("d");
            copy.changeDormant(false);
            expect(copy.getSymbol()).toEqual("g");

            // dormant ghost spawn
            let bBackpack: Backpack = new Backpack([
                new Ability(ActionType.Spawn),
            ]);
            let bGhost: PieceGhost = new PieceGhost(
                "D",
                "Green",
                bBackpack,
                true,
            );
            bGhost.changeDormant(true);
            let copyD: PieceGhost = bGhost.spawn();
            expect(copyD.getSymbol()).toEqual("d");
            expect(copyD.getTeamColor()).toEqual(bGhost.getTeamColor());
            expect(copyD.getBackpack()).not.toBe(aGhost.getBackpack());
            expect(copyD.allowableAction(ActionType.Move)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Attack)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Recruit)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Revive)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Renew)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Swap)).toEqual(false);
            expect(copyD.allowableAction(ActionType.Spawn)).toEqual(true);
            expect(copyD.isActive()).toEqual(true);
            expect(copyD.isDormant()).toEqual(true);
        });
    });

    const backpackHen: Backpack = new Backpack([
        new Ability(ActionType.Renew),
        new Ability(ActionType.Revive),
        new Ability(ActionType.Renew),
    ]);
    const aBlueHen: Piece = new PieceBlueHen("H", "Red", backpackHen, true);
    const backpackMinion = new Backpack([new Ability(ActionType.Swap)]);
    const aMinion: Piece = new PieceMinion("M", "Red", backpackMinion, true);

    test("(1 pts) Piece Class Hierarchy", () => {
        expect(aBlueHen).toBeInstanceOf(Piece);
        expect(aBlueHen).toBeInstanceOf(PieceBlueHen);
        expect(aBlueHen).not.toBeInstanceOf(PieceMinion);
        expect(aBlueHen).not.toBeInstanceOf(PieceGhost);

        expect(aMinion).toBeInstanceOf(Piece);
        expect(aMinion).toBeInstanceOf(PieceMinion);
        expect(aMinion).not.toBeInstanceOf(PieceBlueHen);
        expect(aMinion).not.toBeInstanceOf(PieceGhost);

        expect(aGhost).toBeInstanceOf(Piece);
        expect(aGhost).toBeInstanceOf(PieceGhost);
        expect(aGhost).not.toBeInstanceOf(PieceBlueHen);
        expect(aGhost).not.toBeInstanceOf(PieceMinion);
    });

    test("(2 pts) swap Backpacks", () => {
        aGhost.swapBackpack(aMinion);
        expect(aGhost.getBackpack()).not.toBe(backpackGhost);
        expect(aGhost.getBackpack()).toEqual(backpackMinion);
        expect(aMinion.getBackpack()).not.toBe(backpackMinion);
        expect(aMinion.getBackpack()).toEqual(backpackGhost);
    });
});
