'use strict';

/** Codes de retour communs aux commandes de la CLI (0 = succès). */
const EXIT = Object.freeze({ OK: 0, CANCELLED: 0, FILE_ERROR: 2, FORMAT_ERROR: 3, EMPTY: 4, INVALID_DATA: 5 });

module.exports = { EXIT };
