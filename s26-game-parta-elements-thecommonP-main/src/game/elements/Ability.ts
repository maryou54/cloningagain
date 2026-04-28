import { ActionType } from "./Utilities";

export class Ability {
    private description: ActionType;
    private available: boolean = true;

    constructor(description: ActionType) {
        this.description = description;
    }

    getDescription(): ActionType {
        return this.description;
    }

    isAvailable(): boolean {
        return this.available;
    }

    setAvailable(value: boolean): void {
        this.available = value;
    }

    clone(): Ability {
        const copy = new Ability(this.description);
        copy.setAvailable(this.available);
        return copy;
    }

    equals(other: Ability): boolean {
        return this.description === other.description;
    }

    toString(): string {
        return `${this.description}:${this.available ? "ready" : "expired"}`;
    }
}
