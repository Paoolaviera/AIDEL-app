import { simplify } from '@kaizten/kaizten-typescript';

export enum OperatorsEnum {
  LESS_THAN = '<',
  GREATER_THAN = '>',
  LESS_THAN_OR_EQUAL = '<=',
  GREATER_THAN_OR_EQUAL = '>=',
  EQUAL = '==',
}

export class Operators {
  static readonly ERROR_NOT_DEFINED = 'Comparison operator is not defined';
  static readonly ERROR_EMPTY = 'Comparison operator is empty';
  static readonly ERROR_INVALID = 'Operator must be one of <, >, <=, >=, ==';

  private readonly symbol: string;
  private readonly key: string;

  private constructor(symbol: string, key: string) {
    this.symbol = symbol;
    this.key = key;
  }

  static fromString(value: string): Operators {
    if (value == null) {
      throw new Error(Operators.ERROR_NOT_DEFINED);
    }

    value = simplify(value).toUpperCase();

    if (OperatorsEnum.hasOwnProperty(value)) {
      // es un nombre del enum, ej: "EQUAL"
      const symbol = OperatorsEnum[value as keyof typeof OperatorsEnum];
      return new Operators(symbol, value);
    }

    if (Object.values(OperatorsEnum).includes(value as OperatorsEnum)) {
      // es el símbolo, ej: "=="
      const key = Object.entries(OperatorsEnum).find(
        ([_, v]) => v === value
      )?.[0];
      if (!key) throw new Error(Operators.ERROR_INVALID);
      return new Operators(value, key);
    }

    throw new Error(Operators.ERROR_INVALID);
  }

  equals(other: any): boolean {
    return other instanceof Operators && this.symbol === other.symbol;
  }

  getSymbol(): string {
    return this.symbol;
  }

  getKey(): string {
    return this.key;
  }

  toString(): string {
    return this.symbol;
  }

  static isValid(value: string): boolean {
    value = simplify(value).toUpperCase();
    return (
      OperatorsEnum.hasOwnProperty(value) ||
      Object.values(OperatorsEnum).includes(value as OperatorsEnum)
    );
  }

  static indexOf(value: string): number {
    return Object.values(OperatorsEnum).indexOf(value as OperatorsEnum);
  }

  static random(): Operators {
    const entries = Object.entries(OperatorsEnum);
    const randomEntry = entries[Math.floor(Math.random() * entries.length)];
    if (!randomEntry) {
      throw new Error(Operators.ERROR_INVALID);
    }
    const [key, symbol] = randomEntry;
    return new Operators(symbol, key);
  }

  hashCode(): number {
    return this.symbol.charCodeAt(0);
  }
}
