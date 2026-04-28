import { ActionType } from "./Utilities";
import { Ability } from "./Ability";

export class Backpack {
    private abilities: Ability[] = [];

    constructor(abilities: Ability[] = []) {
        this.abilities = abilities;
    }

    getAbilities(): Ability[] {
        return this.abilities;
    }

    setAbilities(abilities: Ability[]): void {
        this.abilities = abilities;
    }

    renew(): void {
        for (const ability of this.abilities) {
            ability.setAvailable(true);
        }
    }

    hasUsableAbility(type: ActionType): boolean {
        return this.abilities.some(
            (a) => a.getDescription() === type && a.isAvailable()
        );
    }

    changeAvailable(type: ActionType, value: boolean): void {
        for (const ability of this.abilities) {
            if (
                ability.getDescription() === type &&
                ability.isAvailable() !== value
            ) {
                ability.setAvailable(value);
                break;
            }
        }
    }

    emptyBackpack(): void {
        this.abilities = [];
    }

    clone(): Backpack {
        const copied = this.abilities.map((a) => a.clone());
        return new Backpack(copied);
    }

    toString(): string {
        return `[ ${this.abilities.map(a => a.toString()).join(" ")} ]`;
    }

    equals(other: Backpack): boolean {
        const count = (arr: Ability[]) => {
            const map = new Map<string, number>();
            for (const a of arr) {
                const key = a.getDescription();
                map.set(key, (map.get(key) || 0) + 1);
            }
            return map;
        };

        const m1 = count(this.abilities);
        const m2 = count(other.getAbilities());

        if (m1.size !== m2.size) return false;

        for (const [key, val] of m1.entries()) {
            if (m2.get(key) !== val) return false;
        }

        return true;
    }
}
