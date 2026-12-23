import { PROLOGUE, SOIR1 } from './prologue.js';
import { SOIR2 } from './soir2.js';
import { SOIR3 } from './soir3.js';
import { SOIR4 } from './soir4.js';
import { SOIR5, EPILOGUE } from './soir5.js';
export const PARTIES = { Prologue: PROLOGUE, 'Soir 1': SOIR1, 'Soir 2': SOIR2, 'Soir 3': SOIR3, 'Soir 4': SOIR4, 'Soir 5': SOIR5, Épilogue: EPILOGUE };
export const SCENES = Object.assign({}, ...Object.values(PARTIES));
export const PREMIERE = 'p-pont';
export const NOMS = { maud: 'Maud', loisel: 'Loisel', suzanne: 'Suzanne', basile: 'Basile', veilleur: 'Le veilleur', helene: 'Hélène', paul: 'Paul', pons: 'Pons', enfant: 'Un enfant', passante: 'Une passante', foule: 'La foule' };
