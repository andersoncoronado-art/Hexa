export class Email {
  readonly value: string

  constructor(raw: string) {
    const trimmed = raw.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      throw new Error(`Email inválido: ${raw}`)
    }
    this.value = trimmed
  }
}

export class UserName {
  readonly value: string

  constructor(raw: string) {
    const trimmed = raw.trim()
    if (trimmed.length < 2 || trimmed.length > 100) {
      throw new Error('El nombre debe tener entre 2 y 100 caracteres')
    }
    this.value = trimmed
  }
}
