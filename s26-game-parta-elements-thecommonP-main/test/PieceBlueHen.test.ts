import { Ability } from "../src/game/elements/Ability";
import { Backpack } from "../src/game/elements/Backpack";
import { Piece } from "../src/game/elements/Piece";
import { PieceBlueHen } from "../src/game/elements/PieceBlueHen";
import { ActionType } from "../src/game/elements/Utilities";

describe("Piece ", () => {
    const abilitySwap: Ability = new Ability(ActionType.Swap);
    const abilityRenew: Ability = new Ability(ActionType.Renew);
    abilityRenew.setAvailable(false);
    abilitySwap.setAvailable(false);
    const abilities: Ability[] = [
        abilityRenew,
        abilitySwap,
        new Ability(ActionType.Spawn),
        new Ability(ActionType.Swap),
    ];
    const backpackHen: Backpack = new Backpack(abilities);
    // Bluehen backpack
    // Renew - expired, Swap - expired, Spawn - available, Swap - available
    const aBlueHen: PieceBlueHen = new PieceBlueHen(
        "H",
        "Red",
        backpackHen,
        true,
    );


    test("(1 pts) Piece instances", () => {
        expect(aBlueHen).toBeInstanceOf(Piece);
        expect(aBlueHen).toBeInstanceOf(PieceBlueHen);

    });

    test("(1 pts) Piece - speak", () => {
        expect(aBlueHen.speak()).toEqual("Go UD!");
    });

        test("(1 pts) PieceBlueHen allowableActions", () => {
            // aBlueHen can move and attack as permanent abilities
            // and its backpack has
            // Renew - expired, Swap - expired, Spawn - available, Swap - available
            expect(aBlueHen.allowableAction(ActionType.Move)).toEqual(true);
            expect(aBlueHen.allowableAction(ActionType.Attack)).toEqual(true);
            expect(aBlueHen.allowableAction(ActionType.Spawn)).toEqual(true);
            expect(aBlueHen.allowableAction(ActionType.Renew)).toEqual(false);
            expect(aBlueHen.allowableAction(ActionType.Recruit)).toEqual(false);
            expect(aBlueHen.allowableAction(ActionType.Swap)).toEqual(true);
            expect(aBlueHen.allowableAction(ActionType.Revive)).toEqual(false);
        });

        test("(1 pts) PieceBlueHen updateAction", () => {
            let bBlueHen: PieceBlueHen = new PieceBlueHen(
                "H",
                "Red",
                backpackHen,
                true,
            );
            bBlueHen.updateAction(ActionType.Attack);
            bBlueHen.updateAction(ActionType.Attack);
            expect(bBlueHen.getNumAttacks()).toEqual(2);
            // Renew is expired
            expect(
                bBlueHen.getBackpack().hasUsableAbility(ActionType.Renew),
            ).toBe(false);
            // Swap is available
            expect(
                bBlueHen.getBackpack().hasUsableAbility(ActionType.Swap),
            ).toBe(true);
            // use the Swap
            bBlueHen.updateAction(ActionType.Swap);
            // Swap should be expired now
            expect(
                bBlueHen.getBackpack().hasUsableAbility(ActionType.Swap),
            ).toBe(false);
            // Doesn't have a Revive
            expect(
                bBlueHen.getBackpack().hasUsableAbility(ActionType.Revive),
            ).toBe(false);

            bBlueHen.getBackpack().changeAvailable(ActionType.Swap, true);
            expect(
                bBlueHen.getBackpack().hasUsableAbility(ActionType.Swap),
            ).toBe(true);
        });

        test("(1 pts) Piece BlueHen spawn", () => {
            let copyBH: PieceBlueHen = aBlueHen.spawn();
            expect(copyBH.getSymbol()).toEqual("h");
            expect(copyBH.getTeamColor()).toEqual("Red");
            expect(copyBH.isOriginal()).toEqual(false);
            expect(copyBH.getBackpack()).not.toBe(aBlueHen.getBackpack());
            expect(copyBH.allowableAction(ActionType.Move)).toEqual(true);
            expect(copyBH.allowableAction(ActionType.Attack)).toEqual(true);
            expect(copyBH.allowableAction(ActionType.Recruit)).toEqual(false);
            expect(copyBH.allowableAction(ActionType.Revive)).toEqual(false);
            expect(copyBH.allowableAction(ActionType.Spawn)).toEqual(true);
            expect(copyBH.allowableAction(ActionType.Swap)).toEqual(true);
            expect(copyBH.isActive()).toEqual(true);
        });
    });
