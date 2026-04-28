import { Backpack } from "./Backpack";
import { ActionType, BoardLocation } from "./Utilities";

export abstract class Piece {
    protected symbol: string;
    protected teamColor: string;
    protected original: boolean = true; // whether the piece is original or spawned
    protected numSpawns: number = 0;
    protected backpack: Backpack;
    protected active: boolean = true; // whether the piece is in play

    /*Each Piece has some permanent abilities that they keep throughout
    the entire game. 
    These are kept in this array permAbilities. All Pieces can Move.
    */
    protected permAbilities: ActionType[] = [ActionType.Move];

    constructor(
        symbol: string = "X",
        teamColor: string = "NON",
        backpack: Backpack = new Backpack(),
        active: boolean = true,
    ) {
        this.symbol = symbol;
        this.teamColor = teamColor;
        this.backpack = backpack.clone();
        this.active = active;
    }

    getSymbol(): string {
        return this.symbol;
    }

    getTeamColor(): string {
        return this.teamColor;
    }

    getBackpack(): Backpack {
        return this.backpack;
    }

    isActive(): boolean {
        return this.active;
    }

    isOriginal(): boolean {
        return this.original;
    }

    setTeamColor(teamColor: string): void {
        this.teamColor = teamColor;
    }

    setActive(active: boolean): void {
        this.active = active;
    }

    /* For development purposes - all pieces
    can move anywhere on board except from start
    location to start location. So all other paths
    will be considered valid. 
    After game is developed, we will
    add the logic for limiting paths each
    piece can take and override this method
    in each subclass
    */
    validPath(
        startLocation: BoardLocation,
        endLocation: BoardLocation,
    ): boolean {
        if (startLocation === endLocation) {
            return false;
        }
        return true;
    }

    toString(): string {
        return this.teamColor.slice(0, 3) + " " + this.symbol;
    }

    toStringwithBackPack(): string {
        // change to include backpack abilities
        return this.toString() + "\t" + this.backpack.toString();
    }

    // Add your methods

    /* 3.3 Swap backpacks between two pieces */
    swapBackpack(other: Piece): void {
        const temp = this.backpack;
        this.backpack = other.backpack;
        other.backpack = temp;
    }

    /* 3.4 Check if action is allowed */
    allowableAction(action: ActionType): boolean {
        if (this.permAbilities.includes(action)) {
            return true;
        }
        return this.backpack.hasUsableAbility(action);
    }

    /* 3.5 Update action usage */
    updateAction(action: ActionType): void {
        this.backpack.setAvailable(action, false);
    }

    /* 3.1 */
    abstract speak(): string;

    /* 3.2 */
    abstract spawn(): Piece;
}
