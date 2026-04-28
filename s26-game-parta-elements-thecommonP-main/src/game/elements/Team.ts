import { Piece } from "./Piece";

export class Team {
    private teamColor: string;
    private allPieces: Piece[];

    constructor(teamColor: string, allPieces: Piece[]) {
        this.teamColor = teamColor;
        this.allPieces = allPieces;
    }

    getTeamColor(): string {
        return this.teamColor;
    }

    getAllPieces(): Piece[] {
        return this.allPieces;
    }

    removePieceFromTeam(piece: Piece): void {
        const index = this.allPieces.indexOf(piece);
        if (index !== -1) {
            this.allPieces.splice(index, 1);
        }
    }

    addPieceToTeam(piece: Piece): void {
        this.allPieces.push(piece);
        piece.setTeamColor(this.teamColor);
    }

    filterPieces(active: boolean): Piece[] {
        return this.allPieces.filter(
            (p) => p.isActive() === active
        );
    }

        /* toString method
    toString(): string {
        let retString: string =
            "Team : " + this.getTeamColor() + "\n\n  Active Pieces : \n";
        for (let eachPiece of this.filterPieces(true)) {
            retString += "\n  " + eachPiece.toStringwithBackPack();
        }
        retString += "\n\n  Inactive Pieces : \n";
        for (let eachPiece of this.filterPieces(false)) {
            retString += "\n  " + eachPiece.toStringwithBackPack();
        }
        return retString;
    }
        */
}
