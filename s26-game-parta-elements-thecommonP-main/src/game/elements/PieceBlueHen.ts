import { ActionType } from "./Utilities";
import { Backpack } from "./Backpack";
import { Piece } from "./Piece";

export class PieceBlueHen extends Piece {
    private numAttacks: number = 0;
    private readonly MAX_ATTACKS: number = 2;

    constructor(
        symbol: string,
        teamColor: string,
        backpack: Backpack,
        active: boolean
    ) {
        super(symbol, teamColor, backpack, active);
        this.permAbilities.push(ActionType.Attack);
    }

    getNumAttacks(): number {
        return this.numAttacks;
    }

    private increaseNumAttacks(): void {
        this.numAttacks++;
    }

    speak(): string {
        return "Go UD!";
    }

    spawn(): PieceBlueHen {
        const copy = new PieceBlueHen(
            this.getSymbol().toLowerCase(),
            this.getTeamColor(),
            this.getBackpack().clone(),
            true
        );

        for (let i = 0; i < this.numAttacks; i++) {
            copy.increaseNumAttacks();
        }

        return copy;
    }

    updateAction(action: ActionType): void {
        if (action === ActionType.Attack) {
            this.increaseNumAttacks();
        }
        super.updateAction(action);
    }
}
