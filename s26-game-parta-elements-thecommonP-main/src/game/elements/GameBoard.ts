import { BoardSquare } from "./BoardSquare";
import { BoardLocation } from "./Utilities";

export class GameBoard {
    private numRows: number;
    private numCols: number;
    private allSquares: BoardSquare[][];

    constructor(numRows: number, numCols: number) {
        this.numRows = numRows;
        this.numCols = numCols;
        this.allSquares = [];
        this.setUpEmptyBoard();
    }

    getNumRows(): number {
        return this.numRows;
    }

    getNumColumns(): number {
        return this.numCols;
    }

    getAllSquares(): BoardSquare[][] {
        return this.allSquares;
    }

    getSquare(location: BoardLocation): BoardSquare {
        return this.allSquares[location.getRow()][location.getCol()];
    }

    inBounds(location: BoardLocation): boolean {
        const r = location.getRow();
        const c = location.getCol();
        return (
            r >= 0 &&
            r < this.numRows &&
            c >= 0 &&
            c < this.numCols
        );
    }

    isBoardFull(): boolean {
        for (let r = 0; r < this.numRows; r++) {
            for (let c = 0; c < this.numCols; c++) {
                if (this.allSquares[r][c].isEmpty()) {
                    return false;
                }
            }
        }
        return true;
    }

    findRandomEmptySquare(): BoardSquare {
        while (true) {
            const r = GameBoard.getRandomInt(0, this.numRows - 1);
            const c = GameBoard.getRandomInt(0, this.numCols - 1);

            const square = this.allSquares[r][c];
            if (square.isEmpty()) {
                return square;
            }
        }
    }

    private setUpEmptyBoard(): void {
        this.allSquares = [];

        for (let r = 0; r < this.numRows; r++) {
            const row: BoardSquare[] = [];

            for (let c = 0; c < this.numCols; c++) {
                const color =
                    (r + c) % 2 === 0 ? "black" : "white";

                row.push(new BoardSquare(color));
            }

            this.allSquares.push(row);
        }
    }

    toString(): string {
        let boardString = "";
        boardString = boardString.concat("Col :" + "       ");

        for (let col = 0; col < this.getNumRows(); col++) {
            boardString = boardString.concat(col + "        ");
        }

        boardString = boardString.concat("\n");

        for (let row = 0; row < this.getNumRows(); row++) {
            boardString = boardString.concat("Row : " + row + "   ");

            for (let col = 0; col < this.getNumColumns(); col++) {
                boardString = boardString.concat(
                    this.getAllSquares()[row][col].toString() + "  ",
                );
            }

            boardString = boardString.concat("\n");
        }

        return boardString;
    }

    public static getRandomInt(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }
}
