export function assertNonEmptyString(value: unknown, label: string) {
    if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(`Expected ${label} to be a non-empty string`)
    }
}

export function assertNumberOrNull(value: unknown, label: string) {
    if (value === null) return
    if (typeof value !== 'number' || Number.isNaN(value)) {
        throw new Error(`Expected ${label} to be a number or null`)
    }
}

export function assertObject(value: unknown, label: string) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new Error(`Expected ${label} to be an object`)
    }
}
