import { Ability } from "../src/game/elements/Ability";
import { Backpack } from "../src/game/elements/Backpack";
import { Piece } from "../src/game/elements/Piece";
import { PieceBlueHen } from "../src/game/elements/PieceBlueHen";
import { PieceMinion } from "../src/game/elements/PieceMinion";
import { PieceGhost } from "../src/game/elements/PieceGhost";
import { Team } from "../src/game/elements/Team";
import { ActionType } from "../src/game/elements/Utilities";

describe("Team - Problem 5", () => {
    const aTeamColor: string = "Red";
    const bTeamColor: string = "Blue";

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
    const aBlueHen: Piece = new PieceBlueHen(
        "H",
        aTeamColor,
        backpackHen,
        true,
    );
    // Minion backpack
    // Spawn - available, Revive - available
    const backpackMin = new Backpack([
        new Ability(ActionType.Spawn),
        new Ability(ActionType.Revive),
    ]);
    const aMinion: Piece = new PieceMinion("M", aTeamColor, backpackMin, true);
    // Ghost backpack
    // Renew - available, Revive - available, Renew - available
    const backpackGhost = new Backpack([
        new Ability(ActionType.Renew),
        new Ability(ActionType.Revive),
        new Ability(ActionType.Renew),
    ]);
    const aGhost: Piece = new PieceGhost("G", aTeamColor, backpackGhost, true);

    const aPieces: Piece[] = [aBlueHen, aGhost];
    const bBlueHen: Piece = aBlueHen.spawn();
    bBlueHen.setTeamColor(bTeamColor);
    const bBlueHen2: Piece = bBlueHen.spawn();
    const bMinion: Piece = aMinion.spawn();
    bMinion.setTeamColor(bTeamColor);
    const bMinion2: Piece = bMinion.spawn();

    const bPieces: Piece[] = [bBlueHen, bMinion, bBlueHen2, bMinion2];
    const myTeamA: Team = new Team(aTeamColor, aPieces);
    const myTeamB: Team = new Team(bTeamColor, bPieces);

    test("(2 pts) Team constructor - getters", () => {
        expect(myTeamA.getTeamColor()).toEqual(aTeamColor);
        expect(myTeamA.getAllPieces().length).toEqual(2);
        expect(myTeamA.getAllPieces()).toBe(aPieces);
        // pieces in the array should be
        //[aBlueHen, aGhost]
        expect(myTeamA.getAllPieces()[0]).toBe(aBlueHen);
        expect(myTeamA.getAllPieces()[1]).toBe(aGhost);

        expect(myTeamB.getTeamColor()).toEqual(bTeamColor);
        expect(myTeamB.getAllPieces().length).toEqual(4);
        expect(myTeamB.getAllPieces()).toBe(bPieces);
        // pieces int the array should be
        //[bBlueHen, bMinion, bBlueHen2, bMinion2];
        expect(myTeamB.getAllPieces()[0]).toBe(bBlueHen);
        expect(myTeamB.getAllPieces()[1]).toBe(bMinion);
        expect(myTeamB.getAllPieces()[2]).toBe(bBlueHen2);
        expect(myTeamB.getAllPieces()[3]).toBe(bMinion2);
    });

    test("(2 pts) Team removePiece", () => {
        // Team B array
        //[bBlueHen, bMinion, bBlueHen2, bMinion2];
        expect(myTeamB.getAllPieces().length).toEqual(4);

        // Remove the piece from middle
        myTeamB.removePieceFromTeam(bMinion);
        expect(myTeamB.getAllPieces().length).toEqual(3);

        // pieces left should be
        //[bBlueHen, bBlueHen2, bMinion2];
        expect(myTeamB.getAllPieces()[0]).toBe(bBlueHen);
        expect(myTeamB.getAllPieces()[1]).toBe(bBlueHen2);
        expect(myTeamB.getAllPieces()[2]).toBe(bMinion2);

        // removed from front
        myTeamB.removePieceFromTeam(bBlueHen);
        expect(myTeamB.getAllPieces().length).toEqual(2);

        // pieces left should be
        //[ bBlueHen2, bMinion2]
        expect(myTeamB.getAllPieces()[0]).toBe(bBlueHen2);
        expect(myTeamB.getAllPieces()[1]).toBe(bMinion2);

        // removed from end
        myTeamB.removePieceFromTeam(bMinion2);
        expect(myTeamB.getAllPieces().length).toEqual(1);

        // pieces left should be
        //[bBlueHen2]
        expect(myTeamB.getAllPieces()[0]).toBe(bBlueHen2);
    });

    test("(2 pts) Team addPieceToTeam", () => {
        //[aBlueHen,  aGhost]
        expect(myTeamA.getAllPieces().length).toEqual(2);
        // add a piece that was on Blue Team to Team A
        myTeamA.addPieceToTeam(bBlueHen);
        expect(myTeamA.getAllPieces().length).toEqual(3);

        expect(myTeamA.getAllPieces()[0]).toBe(aBlueHen);
        expect(myTeamA.getAllPieces()[1]).toBe(aGhost);
        expect(myTeamA.getAllPieces()[2]).toBe(bBlueHen);
        // color of this piece should have changed to teamAColor
        expect(myTeamA.getAllPieces()[2].getTeamColor()).toEqual(aTeamColor);
        expect(bBlueHen.getTeamColor()).toEqual(aTeamColor);
    });

    test("(2 pts) Team filterPieces", () => {
        //[aBlueHen, aMinion, aGhost]
        let teamA: Team = new Team(aTeamColor, [aBlueHen, aMinion, aGhost]);
        // get all the active pieces
        expect(teamA.filterPieces(true).length).toEqual(3);
        // get all the inactive pieces
        expect(teamA.filterPieces(false).length).toEqual(0);

        aBlueHen.setActive(false);
        aGhost.setActive(false);
        let activePieces: Piece[] = teamA.filterPieces(true);
        expect(activePieces.length).toEqual(1);
        expect(activePieces[0]).toBe(aMinion);

        let inactivePieces: Piece[] = teamA.filterPieces(false);
        expect(inactivePieces.length).toEqual(2);
        expect(inactivePieces[0]).toBe(aBlueHen);
        expect(inactivePieces[1]).toBe(aGhost);
    });
});
