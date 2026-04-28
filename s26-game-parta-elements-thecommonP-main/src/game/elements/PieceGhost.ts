import { ActionType } from "./Utilities";
import { Backpack } from "./Backpack";
import { Piece } from "./Piece";

export class PieceGhost extends Piece {
    private dormant: boolean;

    constructor(
        symbol: string,
        teamColor: string,
        backpack: Backpack,
        active: boolean = true
    ) {
        super(symbol, teamColor, backpack.clone(), active);
        this.dormant = false;
        this.permAbilities.push(ActionType.Attack);
    }

    public isDormant(): boolean {
        return this.dormant;
    }

    public changeDormant(state: boolean): void {
        this.dormant = state;

        if (state) {
            this.symbol = this.isOriginal() ? "D" : "d";
        } else {
            this.symbol = this.isOriginal() ? "G" : "g";
        }
    }

    public speak(): string {
        return "Boo!";
    }

    public override allowableAction(action: ActionType): boolean {
        if (this.dormant) {
            return this.backpack.hasUsableAbility(action);
        }
        return super.allowableAction(action);
    }

    public override spawn(): PieceGhost {
        const child = new PieceGhost(
            this.getSymbol(),
            this.getTeamColor(),
            this.getBackpack().clone(),
            true
        );

        child.original = false;
        child.numSpawns = 0;

        if (this.dormant) {
            child.dormant = true;
            child.symbol = "d";
        } else {
            child.symbol = "g";
        }

        this.numSpawns++;

        return child;
    }

    public updateAction(action: ActionType): void {
        if (action === ActionType.Attack) {
            super.updateAction(action);
        } else {
            super.updateAction(action);
        }
    }
}
