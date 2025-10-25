export class Armazenador {
    constructor() { }
    static salvar(chave, valor) {
        const valueString = JSON.stringify(valor);
        localStorage.setItem(chave, valueString);
    }
    static obter(chave, reviver) {
        const value = localStorage.getItem(chave);
        if (!value) {
            return null;
        }
        if (reviver) {
            return JSON.parse(value, reviver);
        }
        return JSON.parse(value);
    }
}
