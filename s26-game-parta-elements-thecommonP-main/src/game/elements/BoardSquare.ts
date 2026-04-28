import { Piece } from "./Piece";

export class BoardSquare {
    private piece: Piece | null;
    private color: string;

    constructor(color: string) {
        this.color = color;
        this.piece = null;
    }

    getPiece(): Piece | null {
        return this.piece;
    }

    isEmpty(): boolean {
        return this.piece === null;
    }

    getSquareColor(): string {
        return this.color;
    }

    setPiece(piece: Piece): void {
        this.piece = piece;
    }

    removePiece(): Piece | null {
        const temp = this.piece;
        this.piece = null;
        return temp;
    }

    toString(): string {
        if (this.piece === null) {
            return "-------";
        }
        return "-" + this.piece.toString() + "-";
    }
}
