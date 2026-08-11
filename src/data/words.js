// Listes de vrais mots français valides, groupés par longueur exacte

const WORDS_5 = [
  'ABORD', 'ACIDE', 'ACIER', 'ACTIF', 'ADIEU', 'AGILE', 'AIGLE', 'AMOUR', 'ARBRE', 'ARMEE',
  'BATON', 'BLANC', 'CADRE', 'CHAMP', 'CHIEN', 'CORPS', 'DANSE', 'DOUTE', 'ECOLE', 'FLEUR',
  'FORCE', 'FRERE', 'GLACE', 'HERBE', 'HIVER', 'IMAGE', 'JEUNE', 'LIVRE', 'LUNDI', 'MONDE',
  'MUSEE', 'NOEUD', 'OCEAN', 'ORAGE', 'PLAGE', 'PLUIE', 'POEME', 'POIDS', 'PORTE', 'RADIO',
  'RIVES', 'ROBOT', 'ROUTE', 'SABLE', 'SAUCE', 'SOEUR', 'SOLDE', 'STADE', 'TABLE', 'TERRE',
  'TIGRE', 'TRAIN', 'VALSE', 'VERRE', 'VILLE', 'VOILE', 'ZEBRE',
];

const WORDS_6 = [
  'ABSENT', 'ACCENT', 'AGENCE', 'AGNEAU', 'ANIMAL', 'ARGENT', 'ARRIVE', 'AVENIR', 'BATEAU', 'BUREAU',
  'CADEAU', 'CAMION', 'CENTRE', 'CHAINE', 'CHAISE', 'CHEVAL', 'CINEMA', 'CIRQUE', 'CLIENT', 'COLERE',
  'COMBAT', 'COUPLE', 'COUSIN', 'DANGER', 'DESERT', 'DOUANE', 'ECOUTE', 'ECRIRE', 'EGLISE', 'ENFANT',
  'ENNEMI', 'ETOILE', 'FAMINE', 'FIGURE', 'FLEUVE', 'FUSEAU', 'GARAGE', 'GATEAU', 'GROUPE', 'HAMEAU',
  'HOMARD', 'HUMEUR', 'JARDIN', 'JOUEUR', 'LETTRE', 'LOISIR', 'MACHIN', 'MAISON', 'MARCHE', 'MIROIR',
  'MODULE', 'MOTEUR', 'NATURE', 'NIVEAU', 'NUMERO', 'PALAIS', 'PANIER', 'PAPIER', 'PARDON', 'PARENT',
  'PATRIE', 'PAYSAN', 'POISON', 'PONTON', 'PORTEE', 'PRESSE', 'PRINCE', 'PRISON', 'PROPRE', 'RAISIN',
  'RAPIDE', 'REGION', 'RENARD', 'RESEAU', 'RETOUR', 'REVEIL', 'ROMAIN', 'ROSEAU', 'SAISON', 'SALADE',
  'SECRET', 'SOMMET', 'SOURCE', 'SOURIS', 'TENNIS', 'TIROIR', 'TOMATE', 'TRESOR', 'TUNNEL', 'VALISE',
  'VERGER', 'VIOLON', 'VISAGE', 'VOISIN', 'VOYAGE',
];

const WORDS_7 = [
  'ABANDON', 'ACCUEIL', 'ADRESSE', 'AMATEUR', 'ANTENNE', 'ARMOIRE', 'ARRIVEE', 'ARTISTE', 'ATELIER', 'ATTAQUE',
  'AUTOMNE', 'BALEINE', 'CABINET', 'CADENAS', 'CAPITAL', 'CHAMBRE', 'CHAPEAU', 'CHATEAU', 'CHEMISE', 'CIRCUIT',
  'CLOCHER', 'CLOTURE', 'COLLEGE', 'CONCERT', 'CONFORT', 'COURAGE', 'COUTEAU', 'CUISINE', 'DEFAITE', 'DOMAINE',
  'DRAPEAU', 'ECLIPSE', 'ECOLIER', 'EGALITE', 'ELEGANT', 'EMOTION', 'ENFANCE', 'ETRANGE', 'EVASION', 'EXPLOIT',
  'FANTOME', 'FENETRE', 'FORTUNE', 'FRISSON', 'FROMAGE', 'GALERIE', 'GENERAL', 'GRENIER', 'GUITARE', 'HORAIRE',
  'HORIZON', 'HOMMAGE', 'INSECTE', 'JOURNAL', 'JUSTICE', 'LANGAGE', 'LECTURE', 'LEGENDE', 'LIBERTE', 'LOSANGE',
  'LUMIERE', 'MACHINE', 'MAGASIN', 'MALHEUR', 'MANTEAU', 'MASSAGE', 'MATELAS', 'MEDECIN', 'MELODIE', 'MEMOIRE',
  'MESSAGE', 'MIRACLE', 'MODERNE', 'MUSIQUE', 'MYSTERE', 'OREILLE', 'PASSAGE', 'PASSION', 'PATIENT', 'PAYSAGE',
  'PEINTRE', 'PENDULE', 'PENSION', 'PLAFOND', 'PLAISIR', 'PLANETE', 'PLONGEE', 'POISSON', 'POMPIER', 'PORTAIL',
  'POUVOIR', 'PRAIRIE', 'PREMIER', 'PRESENT', 'QUALITE', 'RECETTE', 'REPONSE', 'REUNION', 'ROULEAU', 'ROUTIER',
  'ROYAUME', 'SAGESSE', 'SALAIRE', 'SANDALE', 'SAUVAGE', 'SCIENCE', 'SECONDE', 'SEMAINE', 'SERPENT', 'SILENCE',
  'SOMMEIL', 'SOURIRE', 'SOUTIEN', 'SPECTRE', 'STATION', 'SUPPORT', 'SURFACE', 'SYMBOLE', 'SYSTEME', 'TABLEAU',
  'TAMBOUR', 'TEMPETE', 'TERRAIN', 'TOITURE', 'TOMBEAU', 'TOURNOI', 'TRAVAIL', 'TROPHEE', 'UNIVERS', 'VERSANT',
  'VIEILLE', 'VILLAGE', 'VITESSE', 'VOITURE',
];

const WORDS_8 = [
  'AEROPORT', 'ANCIENNE', 'ARROSAGE', 'ASSIETTE', 'ATTENTAT', 'AUDITEUR', 'BAIGNADE', 'BANQUIER', 'BATIMENT', 'BOUSSOLE',
  'BRACELET', 'CAMPAGNE', 'CANDIDAT', 'CAPITALE', 'CARROSSE', 'CEINTURE', 'CHAPELLE', 'CHEMINEE', 'COLLEGUE', 'COMEDIEN',
  'COQUILLE', 'CORRIDOR', 'COURONNE', 'CREATURE', 'DENTISTE', 'DIALOGUE', 'DISCIPLE', 'DOCUMENT', 'ECONOMIE', 'ECRIVAIN',
  'ELEPHANT', 'ENSEMBLE', 'EPICERIE', 'ESCALIER', 'EXERCICE', 'FAMILIER', 'FAUTEUIL', 'FIGURINE', 'FONCTION', 'GARANTIE',
  'GLISSADE', 'GUERISON', 'HABITANT', 'HARMONIE', 'HERITAGE', 'HORLOGER', 'IMMEUBLE', 'INCENDIE', 'INSTINCT', 'JARDINET',
  'JUGEMENT', 'LAITERIE', 'LIBRAIRE', 'MAGICIEN', 'MATERIEL', 'MOBILIER', 'MONTAGNE', 'MUSICIEN', 'NATATION', 'NOBLESSE',
  'NOTATION', 'NOUVELLE', 'OFFICIEL', 'OMELETTE', 'PANORAMA', 'PANTALON', 'PAPILLON', 'PATIENCE', 'PERSONNE', 'PLONGEUR',
  'POLITESSE', 'PORTIERE', 'POSITION', 'POSSIBLE', 'PRECIEUX', 'PRESENCE', 'PROBLEME', 'PROVINCE', 'PUISSANT', 'QUESTION',
  'RAPIDITE', 'REALISME', 'REGIONAL', 'RELIGION', 'RETRAITE', 'RICHESSE', 'SENSIBLE', 'SORCIERE', 'SOUFFLET', 'SOUVENIR',
  'STATIQUE', 'SURPRISE', 'TENDANCE', 'TERRASSE', 'TERRIBLE', 'TOBOGGAN', 'TOILETTE', 'TONNERRE', 'TOURISME', 'TRAGEDIE',
  'TRAITEUR', 'TROTTOIR', 'VACANCES', 'VAISSEAU', 'VICTOIRE', 'VIOLENCE', 'VOYAGEUR',
].filter((w) => w.length === 8);

export const LOCAL_WORDS_BY_LENGTH = {
  5: WORDS_5,
  6: WORDS_6,
  7: WORDS_7,
  8: WORDS_8,
};

export const LOCAL_WORDS = [...WORDS_5, ...WORDS_6, ...WORDS_7, ...WORDS_8];

const VALID_LETTERS = /^[A-ZÀÂÄÉÈÊËÏÎÔÖŒÜÇ]+$/;

// Cache API par longueur - l'API est la source principale, la liste locale sert de secours
const apiCacheByLength = { 5: [], 6: [], 7: [], 8: [] };
const CACHE_SIZE_PER_LENGTH = 15;

async function fetchWordOfLength(length) {
  try {
    const response = await fetch(`https://trouve-mot.fr/api/size/${length}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error('API failed');
    const data = await response.json();
    const word = data[0]?.name?.toUpperCase();
    if (word && word.length === length && VALID_LETTERS.test(word)) {
      return word;
    }
  } catch (error) {
    // Silencieux, on retombera sur le fallback local
  }
  return null;
}

async function fillCacheForLength(length) {
  if (apiCacheByLength[length].length >= CACHE_SIZE_PER_LENGTH) return;
  const attempts = 5;
  const results = await Promise.all(
    Array.from({ length: attempts }, () => fetchWordOfLength(length))
  );
  const words = results.filter(Boolean);
  apiCacheByLength[length] = [...new Set([...apiCacheByLength[length], ...words])].slice(0, CACHE_SIZE_PER_LENGTH);
}

function getLocalWordOfLength(length) {
  const list = LOCAL_WORDS_BY_LENGTH[length] || LOCAL_WORDS;
  return list[Math.floor(Math.random() * list.length)];
}

// Renvoie un mot de la longueur demandée : API en priorité, secours local sinon
export async function getWordByLength(length) {
  fillCacheForLength(length).catch(() => {});

  if (apiCacheByLength[length].length > 0) {
    const cache = apiCacheByLength[length];
    const word = cache[Math.floor(Math.random() * cache.length)];
    apiCacheByLength[length] = cache.filter((w) => w !== word);
    return word;
  }

  const fetched = await fetchWordOfLength(length);
  if (fetched) return fetched;

  return getLocalWordOfLength(length);
}

// Version synchrone immédiate (utilisée pour éviter un écran vide pendant l'appel API)
export function getWordByLengthSync(length) {
  const cache = apiCacheByLength[length];
  if (cache && cache.length > 0) {
    return cache[Math.floor(Math.random() * cache.length)];
  }
  return getLocalWordOfLength(length);
}

if (typeof window !== 'undefined') {
  [5, 6, 7, 8].forEach((length) => fillCacheForLength(length).catch(() => {}));
}
