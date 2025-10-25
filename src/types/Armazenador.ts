export class Armazenador {
  private constructor() {}

  static salvar(chave: string, valor: any): void {
    const valueString = JSON.stringify(valor);
    localStorage.setItem(chave, valueString);
  }

  static obter<T>(
    chave: string,
    reviver?: (key: string, value: any) => any
  ): T | null {
    const value = localStorage.getItem(chave);
    if (!value) {
      return null;
    }

    if (reviver) {
      return JSON.parse(value, reviver) as T;
    }

    return JSON.parse(value) as T;
  }
}
