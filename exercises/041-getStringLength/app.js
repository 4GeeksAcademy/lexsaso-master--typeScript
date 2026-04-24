"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getStringLength(string) {
    let contador = 0;
    let cadenaAuxiliar = string;
    // Mientras la cadena no este vacia ...
    while (cadenaAuxiliar !== "") {
        // Cortamos la primera letra usando slice(1)
        cadenaAuxiliar = cadenaAuxiliar.slice(1);
        // sumamos 1 al contador
        contador++;
    }
    return contador;
}
