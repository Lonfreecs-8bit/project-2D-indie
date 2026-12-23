// Objets à lire : deux ou trois lignes, vraies mais incomplètes. main : écrit à la main (Caveat).
export const PAPIERS = {
  arrete: { titre: 'Mairie de Sainte-Ondée', lignes: ['Le pont du Bac est fermé jusqu’à nouvel ordre.', 'Il est interdit de nourrir, d’appeler ou d’éclairer la riveraine.'], tampon: 'AFFICHÉ' },
  lexique: { titre: 'Lexique municipal', signes: [['keso', 'prendre'], ['kewi', 'prendre'], ['sino', 'étranger'], ['sime', 'ami'], ['tapi', 'pluie']], lignes: ['Établi par C. Oriel. Imprimé par la mairie.'], tampon: 'OFFICIEL' },
  contrat: { titre: 'Contrat', lignes: ['Maud Serein, interprète. Cinq audiences, cinq soirs.', 'Objet : obtenir le départ de la riveraine avant la crue.'], tampon: 'REÇU' },
  clause9: { titre: 'Contrat, clause 9', lignes: ['Une prime sera versée si l’entretien se déroule sans incident.', 'Est un incident toute phrase qui trouble l’ordre public.'] },
  ampoule: { titre: 'Une ampoule grillée', main: true, lignes: ['« 3 novembre. Onze jours. »', 'Toutes les autres ont une date, elles aussi. Aucune n’a été jetée.'] },
  gerbe: { titre: 'Un reçu, dans les fleurs', lignes: ['Une gerbe, 64 lys. Payé comptant par M. Loisel.', 'Au dos : « Ne pas envoyer la note à la mairie. »'] },
  facture: { titre: 'Marbrerie Pons', lignes: ['64 noms gravés, au tarif de la lettre.', 'Dont 41 sans corps retrouvé : ajouter une croix, sans supplément.'], tampon: 'IMPAYÉ' },
  plan: { titre: 'Pont du Bac, plan d’origine', lignes: ['La loge du passeur y est dessinée. Elle porte une date.', 'La première pile du pont a été posée onze ans plus tard.'] },
  index: { titre: 'Index des pièces reçues', lignes: ['411. Le 10. Terrain, mur mitoyen. Traité.', '412. Traduction, rectificatif. Reçu, à traiter.', '413. Le 12. Décès, extrait. Traité.'] },
  avis: { titre: 'Avis au personnel', lignes: ['« Traité » monte au rayon. « Refusé » descend à la cave.', '« À traiter » ne bouge pas du guichet qui l’a reçu.'] },
  service: { titre: 'Service des guichets', lignes: ['1 : naissances et décès. 2 : terrains. 3 : ponts, eaux, traductions.', 'Le guichet 3 est fermé le 10 et le 12.'] },
  piece412: { titre: 'Pièce 412. Rectificatif', main: true, signes: [['keso', '']], lignes: ['Erreur de ma part, page 1 du lexique. Ce signe ne veut pas dire « prendre ». Il veut dire', 'Prévenir Rive-Basse ce soir. C. Oriel.'], tampon: 'REÇU, À TRAITER. A. L.', cache: true },
  garde: { titre: 'Carnet de garde, nuit de la crue', main: true, lignes: ['« Tiré trois fois. Elle s’est arrêtée.', 'Elle tenait quelque chose. »'] },
  comptine: { titre: 'À la craie, sur le parapet', main: true, lignes: ['« Penche, penche, la Kéwikou,', 'prends ma sœur et rends-la nous. »'] },
  botte: { titre: 'Une botte d’enfant', main: true, lignes: ['Pied gauche. Pointure 28. Dedans, au feutre : « L. Q. »', 'La semelle est neuve. Quelqu’un la fait refaire.'] },
  planche: { titre: 'Une planche de barque', lignes: ['Deux prénoms et une date, gravés au couteau : Jean, Marthe.', 'Les mêmes sont sur le mémorial. Morts trois ans plus tôt.'] },
};
