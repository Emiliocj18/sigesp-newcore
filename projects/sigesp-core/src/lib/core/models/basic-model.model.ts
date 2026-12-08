export class MBasicModel{

    public isNew: boolean = false;
    public error: boolean = false;
    public selected: boolean = false;

    constructor(){}

}

/**
 * Normaliza valores numéricos que llegan como texto (PHP legado), número
 * (Nest/Postgres) o vacío.
 */
export function toNumber(value: unknown, fallback = 0): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
