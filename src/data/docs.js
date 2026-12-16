// Les PDF sont dans public/assets : BASE_URL garde les liens valides une fois déployé
const base = import.meta.env.BASE_URL;

export const CV = {
    src: `${base}assets/CV_Lucas_Song (1).pdf`,
    title: 'Mon CV',
};

export const TABLEAU_E5 = {
    src: `${base}assets/SONG_Lucas-E5_Tableau_de_synthese_BTS_SIO_2026.pdf`,
    title: 'Tableau de synthèse E5',
};
