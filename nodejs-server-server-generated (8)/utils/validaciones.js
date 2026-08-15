/**
 * Valida un IBAN bancario español.
 * @param {string} iban - IBAN a validar.
 * @returns {{ valido: boolean, iban: string, ajeno: boolean }}
 */
function validarIBAN(iban) {
    if (typeof iban !== 'string') {
        return { valido: false, iban: '', ajeno: true };
    }
    // Eliminar espacios
    const ibanSinEspacios = iban.replace(/\s+/g, '').toUpperCase();

    // Comprobar longitud (24 caracteres para España)
    const esLongitudValida = ibanSinEspacios.length === 24;

    // Comprobar formato: empieza por ES y los siguientes 22 son dígitos
    const esFormatoValido = /^ES\d{22}$/.test(ibanSinEspacios);

    // IBAN ajeno: true si NO empieza por ES69, false si sí
    const ajeno = !ibanSinEspacios.startsWith('ES69');

    return {
        valido: esLongitudValida && esFormatoValido,
        iban: ibanSinEspacios,
        ajeno
    };
}

/**
 * Valida un NIF español.
 * @param {string} dni - DNI a validar.
 * @returns {boolean} - true si es válido, false si no.
 */
function validarDNI(dni) {
    if (typeof dni !== 'string') return false;
    const dniSinEspacios = dni.replace(/\s+/g, '').toUpperCase();
    // Formato: 8 dígitos y una letra
    if (!/^\d{8}[A-Z]$/.test(dniSinEspacios)) return false;
    const numero = parseInt(dniSinEspacios.slice(0, 8), 10);
    const letra = dniSinEspacios[8];
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    return letra === letras[numero % 23];
}

module.exports = {
    validarIBAN,
    validarDNI
};