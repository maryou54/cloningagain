import { Backpack } from "./Backpack";
import { Piece } from "./Piece";
import { ActionType, MinionKind } from "./Utilities";

export class PieceMinion extends Piece {
    private kind: MinionKind = MinionKind.Friendly;
    private numRecruits: number = 0;
    private readonly MAX_RECRUITS: number = 3;

    constructor(
        symbol: string,
        teamColor: string,
        backpack: Backpack,
        active: boolean
    ) {
        super(symbol, teamColor, backpack, active);
        this.permAbilities.push(ActionType.Recruit);
    }

    getNumRecruits(): number {
        return this.numRecruits;
    }

    getKind(): MinionKind {
        return this.kind;
    }

    private increaseNumRecruits(): void {
        this.numRecruits++;
        this.updateKind();
    }

    private updateKind(): void {
        if (this.numRecruits >= this.MAX_RECRUITS) {
            this.kind = MinionKind.Evil;
            this.symbol = "E";
            this.permAbilities = [ActionType.Move, ActionType.Attack];
        }
    }

    speak(): string {
        return this.kind === MinionKind.Friendly ? "Bello!" : "Grrr!";
    }

    updateAction(action: ActionType): void {
        if (action === ActionType.Recruit) {
            this.increaseNumRecruits();
        } else {
            super.updateAction(action);
        }
    }

    spawn(): PieceMinion {
        const copy = new PieceMinion(
            this.getSymbol(),
            this.getTeamColor(),
            this.getBackpack().clone(),
            true
        );

        for (let i = 0; i < this.numRecruits; i++) {
            copy.increaseNumRecruits();
        }

        return copy;
    }
}
