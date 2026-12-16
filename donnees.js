/* ============================================================================
   MISSION CHANTIER — toutes les valeurs affichées, avec leur source.
   Rien n'est écrit en dur dans index.html : tout ce qui est un chiffre, une
   règle ou une loi vient d'ici. Ce qui est un CHOIX DE JEU est dit comme tel.
   ============================================================================ */
export const DONNEES = {

  /* ==================================================================
     STATION 1 — LA POUTRE EN BÉTON ARMÉ (ingénieur·e structure)
     Poutre P1 du plancher haut de l'immeuble : on la comprend à l'essai,
     on place les aciers, on les dimensionne (Eurocode 2), puis on vérifie.
     Calcul ELU en flexion simple, section rectangulaire sans acier comprimé,
     diagramme rectangulaire simplifié (0,8·x ; η = 1) :
       μ = MEd/(b·d²·fcd) ; α = 1,25·(1 − √(1 − 2μ)) ; z = d·(1 − 0,4·α) ; As = MEd/(z·fyd)
     (ces trois relations découlent de μ = 0,8·α·(1 − 0,4·α), écrite dans la
     source ENPC pour μlim).
     Vérification d'une solution : α = As·fyd/(0,8·b·d·fcd), MRd = As·fyd·z.
     ================================================================== */
  poutre: {
    portee: 5.00,                    /* m, poutre isostatique — HYPOTHÈSE DU PROJET (simplification) */
    largeur: 4.00,                   /* m de plancher repris par la poutre — HYPOTHÈSE DU PROJET */
    b: 0.25, h: 0.45, d: 0.40,       /* m — section choisie (d = h − 5 cm : HYPOTHÈSE d'enrobage) */
    dalle: 0.20,                     /* m d'épaisseur — HYPOTHÈSE DU PROJET */
    poidsBA: 25,                     /* kN/m³ */
    sourcePoids: 'Poly ENPC « Notions de dimensionnement et d’avant-projet de bâtiment » (V5.0), tab. 2 : béton de poids normal 24 kN/m³, « ajouter 1 kN/m³ pour un taux de ferraillage normal »',
    revetement: 1.0,                 /* kN/m² — revêtements et cloisons : HYPOTHÈSE DU PROJET, non sourcée */
    exploitation: 1.5,               /* kN/m² — catégorie A : habitation, et aussi chambres d'hôpital (EN 1991-1-1, tab. 6.1) */
    sourceExploitation: 'Poly ENPC (V5.0), tab. 6 : habitation, catégorie A, valeur de l’Annexe nationale q = 1,5 kN/m²',
    gammaG: 1.35, gammaQ: 1.5,
    sourceELU: 'Poly ENPC (V5.0), tab. 18 : combinaison ELU STR, éq. 6.10 — 1,35·Gk,sup + 1,5·Qk,1',
    beton: { classe: 'C25/30', fck: 25, fctm: 2.6, gammaC: 1.5, alphaCC: 1,
      source: 'Cerema, « CHAMOA-P — Annexes » (février 2023), p. 35 : γc = 1,5 (ELU fondamental), αcc = 1, fcd = αcc·fck/γc ; AFGC, note « Caractéristiques mécaniques des bétons » (14/02/2023) : αcc entre 0,8 et 1,0, valeur recommandée 1',
      sourceFctm: 'Structville (2020), « Minimum area of reinforcement required for reinforced concrete beams » : fctm = 2,6 MPa pour fck = 25 MPa (tableau 3.1 de l’EN 1992-1-1) — source secondaire' },
    acier: { nuance: 'B500', fyk: 500, gammaS: 1.15, rho: 7850,
      source: 'Poly ENPC (V5.0), p. 14 : fyd = fyk/γs avec γs = 1,15, fyk = 500 MPa, Es = 200 000 MPa ; acier 77 à 78,5 kN/m³ (tab. 2)' },
    muLim: 0.372,
    sourceMuLim: 'Poly ENPC (V5.0), p. 15 : μlim = 0,8·αlim·(1 − 0,4·αlim) = 0,372 (acier B500)',
    asMin: { k: 0.26, plancher: 0.0013,
      source: 'Structville (2020) : As,min = 0,26·(fctm/fyk)·bt·d ≥ 0,0013·bt·d ; As,max = 0,04·Ac (EN 1992-1-1, § 9.2.1.1) — source secondaire, texte de la norme payant' },
    longueurBarres: 5.30,            /* m, ancrages compris — HYPOTHÈSE pour le métré d'acier */
    /* les cinq solutions proposées (nombre × diamètre en mm) */
    options: [ { n:4, phi:16 }, { n:3, phi:20 }, { n:5, phi:16 }, { n:4, phi:20 }, { n:3, phi:25 } ],
    /* le laboratoire : essais à rupture et poutre posée à plat */
    sourceInertie: '« Synthèse – Moments quadratiques » (L’Université numérique) : IGz = b·h³/12 ; « plus la matière est éloignée de l’axe Gz, plus le moment quadratique est grand (et plus la rigidité en flexion est grande) »',
    sourceFlexion4pts: 'A. Asselin et al., « Étude théorique d’une poutre en flexion 4 points », ENS Paris-Saclay, eduscol (10/02/2020) : flexion pure entre les deux points de chargement (L/3 à 2L/3)',
    ruine: 'Ruine ESTIMÉE avec les relations de la note de calcul et les résistances caractéristiques fck, fyk (sans coefficient partiel) — pas une valeur d’essai.',
    reserve: 'Poutre supposée sur deux appuis simples (en réalité souvent continue), section rectangulaire 25 × 45 (la dalle n’est pas comptée) ; effort tranchant, ouverture des fissures et flèche : vérifications simplifiées au bureau d’études (étape 7) ; la déformée affichée est illustrative.',
    /* v22 — les vérifications (bureau d'études, étape 7) : EN 1992-1-1, § 6.2, 7.3, 7.4 */
    verif: {
      cRdc: 0.18, kMax: 2.0, rhoMax: 0.02, vmin: 0.035, cotTheta: 1.0, zSurD: 0.9, cadre: 8, brins: 2,
      sourceTranchant: 'BTS Bâtiment, épreuve E41, session 2014, annexe 8 « Organigramme simplifié de calcul des armatures d’effort tranchant » (EC2 6.2, 6.8, 6.9, 9.5N ; z = 0,9d ; θ = 45°) ; IDEA StatiCa, base de connaissances « Effort tranchant » : CRd,c = 0,18/γc, k = 1 + √(200/d) ≤ 2, ρl ≤ 0,02, vmin = 0,035·k^3/2·fck^1/2',
      psi2: 0.3, sourcePsi: 'Poly ENPC (V5.0) : tab. 5 (chambres d’hôpital en catégorie A), tab. 16 (catégorie A : ψ0 = 0,7, ψ1 = 0,5, ψ2 = 0,3), tab. 20 et p. 12 (la combinaison quasi-permanente sert à la déformation et à l’ouverture des fissures)',
      Es: 200000, Ecm: 31000, sourceEcm: 'EN 1992-1-1:2004, tableau 3.1 : C25/30, Ecm = 31 GPa ; Es = 200 000 MPa (poly ENPC, p. 14)',
      wmax: 0.4, classe: 'XC1', sourceWmax: 'EN 1992-1-1, tableau 7.1N (texte anglais de la DSTU-N B EN 1992-1-1:2010) : X0, XC1 → 0,4 mm sous combinaison quasi-permanente (aspect seulement) ; tableau 4.1 : XC1 = béton à l’intérieur de bâtiments à faible humidité',
      espacement: [[160, 300], [200, 300], [240, 250], [280, 200], [320, 150], [360, 100]],
      sourceEspacement: 'EN 1992-1-1, § 7.3.3(2) et tableau 7.3N, colonne wk = 0,4 mm (DSTU-N B EN 1992-1-1:2010, texte anglais) : pour les fissures dues aux charges, « either » le tableau 7.2N « or » le tableau 7.3N ; σs sur section fissurée',
      K: 1.0, sourceFleche: 'EN 1992-1-1, § 7.4.2(2), expressions (7.16.a/b) et (7.17) (DSTU-N B EN 1992-1-1:2010, texte anglais) ; K = 1,0 pour une poutre sur appuis simples (poly ENPC, tab. 24 ; The Concrete Centre, « Deflection »)',
      ecartBarres: 0.075   /* m — entraxe des 3 barres dans 25 cm, avec l'hypothèse « 5 cm au centre des barres » des deux côtés */
    },
    /* v22 — la variante bas carbone (bureau d'études, étape 8) : ordres de grandeur sourcés, à ne pas combiner */
    variante: {
      betonTrad: 188.05, sourceTrad: 'AQC, plaquette « Béton bas carbone : bonnes pratiques » (septembre 2021) : « exemple d’un béton non armé traditionnel C25/30 XC1/XC2 S3 prêt à l’emploi > 188,05 kg éq. CO2/m3 » (Betie, base INIES, cycle de vie)',
      reduction: [20, 40], sourceReduction: 'AQC (2021) : réduction affichée « de l’ordre de 20 à 40 %, voire davantage, par rapport à une référence formulée au CEM I »',
      exemple: { nom: 'groupe scolaire Jean Zay (Toulouse)', classe: 'C25/30 XC1', valeur: 135 }, sourceExemple: 'SNBPE, « Le béton bas carbone » (2021) : exemple de réalisation, « C25/30 XC1 135 kg CO2 eq./m3 » (rendu chantier, armatures non comprises)',
      acier: 'AQC (2021) : pour un béton armé à 150 kg/m³ d’acier, la contribution des armatures est « du même ordre de grandeur que celle du béton »',
      vigilance: 'AQC (2021) : prise et montée en résistance « peuvent être plus lentes » → « allongement des cycles de décoffrage », « cure plus poussée » ; SNBPE (2021) : attention « aux résistances aux jeunes âges, à la cure, au temps de décoffrage »',
      longueur: 5.30      /* m — longueur hors tout de la poutre (barres : 5,30 m) */
    }
  },

  /* ==================================================================
     STATION 2 — CHASSE AUX DANGERS (chef·fe de chantier, préventeur·rice)
     Cinq situations interdites par le Code du travail, cachées sur le
     chantier. Les textes sont courts pour des lycéens ; l'article est cité.
     ================================================================== */
  dangers: {
    duree: 60,                       /* s — (v1–v2) plus utilisé : la visite n'est plus chronométrée */
    liste: [
      { id: 'charge',  titre: 'Charge au-dessus d’une personne',
        regle: 'On ne fait jamais passer une charge au-dessus des gens.',
        article: 'Code du travail, art. R4323-36',
        texte: '« Il est interdit de transporter des charges au-dessus des personnes, sauf si cela est requis […]. Dans ce cas, un mode opératoire est défini et appliqué. »',
        action: 'Dégager la zone située sous la charge et revoir le trajet de levage.' },
      { id: 'bord',    titre: 'Bord de dalle sans garde-corps',
        regle: 'En hauteur, un garde-corps entre 1 m et 1,10 m, avec lisse et plinthe.',
        article: 'Code du travail, art. R4323-59',
        texte: 'Garde-corps « placés à une hauteur comprise entre un mètre et 1,10 m », avec plinthe de 10 à 15 cm, main courante et lisse intermédiaire.',
        action: 'Éloigner l’ouvrier du bord et poser le garde-corps manquant (main courante, lisse, plinthe).' },
      { id: 'echelle', titre: 'Travail debout sur une échelle',
        regle: 'Une échelle sert à monter, pas à travailler.',
        article: 'Code du travail, art. R4323-63',
        texte: '« Il est interdit d’utiliser les échelles, escabeaux et marchepieds comme poste de travail. » (sauf exceptions encadrées)',
        action: 'Faire descendre l’ouvrier et prévoir un poste de travail en hauteur protégé.' },
      { id: 'tranchee', titre: 'Tranchée profonde sans blindage',
        regle: 'Plus de 1,30 m de profondeur : on blinde avant de descendre.',
        article: 'Code du travail, art. R4534-24',
        texte: 'Fouilles en tranchée de plus de 1,30 m de profondeur et de largeur au plus égale aux deux tiers de la profondeur : blindages, étrésillons ou étais, mis en place avant toute descente.',
        action: 'Faire remonter l’ouvrier et blinder la fouille avant toute redescente.' },
      { id: 'casque',  titre: 'Ouvrier sans casque',
        regle: 'Les équipements de protection sont fournis… et portés.',
        article: 'Code du travail, art. R4321-4',
        texte: 'L’employeur met à disposition les équipements de protection individuelle appropriés et « veille à leur utilisation effective ».',
        action: 'Faire porter le casque : l’employeur fournit les EPI et veille à leur port.' },
      /* v22 : le bruit (INRS, fiche bruit n° 104 ; Code du travail, R4431-2, R4434-3, R4434-7) */
      { id: 'bruit',   titre: 'Brise-roche : l’aide n’a pas de protection auditive',
        regle: 'Au-delà de 85 dB(A) : protections auditives portées, zone bruyante signalée.',
        article: 'Code du travail, art. R4434-7 et R4434-3',
        texte: 'Brise-roche hydraulique sur mini-pelle : « 100 dB(A) derrière la pelle en burinage » (INRS). Au-delà de 85 dB(A), l’employeur veille à ce que les protecteurs auditifs « soient effectivement utilisés » ; la zone fait l’objet d’une « signalisation appropriée ».',
        action: 'Faire porter un casque antibruit à l’aide, baliser la zone et poser le panneau d’obligation.' }
    ],
    source: 'Code du travail, articles R4323-36, R4323-59, R4323-63, R4534-24, R4321-4, R4434-3 et R4434-7 (texte consulté sur code.travail.gouv.fr, reproduit de Légifrance ; R4434-3 via OPPBTP)',
    bruit: { brh: 100, brhHeure: 94, sourceBRH: 'INRS, fiche bruit n° 104 « Comparaison de 3 outils de démolition et concassage » : BRH sur mini-pelle, « 94 dB(A) sur une heure (100 dB(A) derrière la pelle en burinage) »',
      seuils: [80, 85, 87], sourceSeuils: 'Code du travail, R4431-2 ; INRS, « Focus juridique — bruit : obligations » (mai 2019) : 80 dB(A) mise à disposition des protecteurs, 85 dB(A) signalisation et port effectif, 87 dB(A) valeur limite (atténuation du protecteur comprise)',
      dose: 'INRS, « Bruit — exposition et risque » (mis à jour le 26/10/2022) : « être exposé 8 heures à 80 dB(A) est aussi dangereux que d’être exposé 1 heure à 89 dB(A) »',
      panneau: 'Arrêté du 4 novembre 1993, annexe II : panneau d’obligation de forme ronde, « pictogramme blanc sur fond bleu » (pictogramme dessiné pour l’application)' }
  },

  /* ==================================================================
     STATION 3 — L'IMPLANTATION À LA STATION TOTALE (géomètre-topographe)
     La station, posée sur un point connu, calcule le gisement et la distance
     vers chaque point du plan, puis donne au porte-prisme les écarts à
     corriger. Formules (grades) : D = √(ΔE² + ΔN²) ; tan G = ΔE/ΔN, puis
     correction de quadrant.
     ================================================================== */
  geometre: {
    /* coordonnées du repère du projet (m) — VALEURS DU SCÉNARIO */
    station: { nom:'S', E: 1007.500, N: 1987.500 },
    reference: { nom:'R', E: 1007.500, N: 2020.000 },
    points: { A: { E: 1009.500, N: 1992.500, nom:'angle sud-ouest' }, B: { E: 1018.500, N: 1992.500, nom:'angle sud-est' } },
    tolerance: 0.01,                 /* m — CHOIX DE JEU (« au centimètre ») */
    depart: { dT: 0.20, dL: -0.90 }, /* m — où se trouve le porte-prisme au départ (transversal, longitudinal) */
    sourceFormules: 'Formulaire d’aide à la résolution des problèmes de calcul topométrique, Bac pro Technicien géomètre-topographe, session 2018 (eduscol), § 8 : D = √(Δx² + Δy²), tan G = Δx/Δy et corrections de quadrant (+200, +400 gon)',
    instrument: 'Station totale robotisée de classe 1″ : angles à 1″ (0,3 mgon), distances sur prisme 1 mm + 2 ppm, poursuite automatique du prisme',
    sourceInstrument: 'Trimble, fiche technique « Trimble S7 Total Station » (PN 022516-154, 04/2015) : précision angulaire 1″ (0,3 mgon) selon les versions, mesure sur prisme 1 mm + 2 ppm (ISO 17123-4), Autolock'
  },

  /* ==================================================================
     STATION 2 (avant la visite) — PRÉPARER L'INTERVENTION
     Sur un chantier soumis à coordination SPS, chaque entreprise rédige un
     PPSPS : risques prévisibles, protections collectives ou, à défaut,
     individuelles. Le « plan de prévention » est son équivalent pour une
     intervention dans un établissement en activité.
     ================================================================== */
  prevention: {
    questions: [
      { id:'bord', activite:'Coffrage en rive du plancher haut (R+1)', risque:'Chute de hauteur',
        options:[ { t:'Garde-corps en rive avant l’intervention', s:'protection collective', ok:true },
                  { t:'Harnais, sans point d’ancrage prévu', s:'protection individuelle seule' },
                  { t:'Consigne orale de prudence', s:'aucune protection' } ],
        article:'L4121-2, 8° (collectif en priorité) · R4323-59 (garde-corps) · R4323-61 (harnais : seulement à défaut)' },
      { id:'tranchee', activite:'Pose des réseaux dans une tranchée de 1,60 m', risque:'Ensevelissement',
        options:[ { t:'Casque et bottes de sécurité', s:'protection individuelle seule' },
                  { t:'Blindage de la fouille avant toute descente', s:'protection collective', ok:true },
                  { t:'Travailler vite, à deux', s:'aucune protection' } ],
        article:'R4534-24 (blindage au-delà de 1,30 m)' },
      { id:'charge', activite:'Levage de la charpente à la grue', risque:'Chute de la charge',
        options:[ { t:'Casque pour ceux qui passent dessous', s:'protection individuelle seule' },
                  { t:'Avertisseur sonore de la grue', s:'information seule' },
                  { t:'Zone balisée : personne sous la charge', s:'organisation du levage', ok:true } ],
        article:'R4323-36 (pas de charge au-dessus des personnes)' },
      { id:'echelle', activite:'Enduit sous plafond, à 2,80 m', risque:'Chute de hauteur',
        options:[ { t:'Plateforme roulante avec garde-corps', s:'poste de travail protégé', ok:true },
                  { t:'Échelle tenue par un collègue', s:'l’échelle n’est pas un poste de travail' },
                  { t:'Escabeau posé sur un tréteau', s:'instable' } ],
        article:'R4323-63 (échelle interdite comme poste de travail)' }
    ],
    points: 50,                      /* par bonne réponse du premier coup — CHOIX DE JEU */
    sources: [
      'Code du travail, art. R4532-56 : l’entrepreneur établit son PPSPS dans les trente jours suivant la réception du contrat (commentaire OPPBTP : avant le début des travaux)',
      'Code du travail, art. R4532-66 : le PPSPS « définit les risques prévisibles » et « indique les mesures de protection collective ou, à défaut, individuelle »',
      'Code du travail, art. R4512-6 : plan de prévention arrêté « avant le début des travaux » après inspection commune préalable ; art. R4511-3 : ces dispositions ne s’appliquent pas aux chantiers soumis à l’obligation de coordination'
    ]
  },

  /* ==================================================================
     STATION 4 (après le phasage) — LE PLANNING ET L'ALÉA
     Méthode du chemin critique : un retard sur une tâche critique retarde
     la livraison ; accélérer coûte, et ne sert que sur le chemin critique.
     Durées, prix et surcoûts : EXEMPLE PÉDAGOGIQUE, non sourcés.
     ================================================================== */
  planning: {
    taches: [
      { id:'terr', nom:'Terrassement',      debut:0,  duree:5,  critique:true },
      { id:'fond', nom:'Fondations',        debut:5,  duree:10, critique:true },
      { id:'murs', nom:'Murs',              debut:15, duree:25, critique:true },
      { id:'charp',nom:'Charpente',         debut:40, duree:10, critique:true },
      { id:'couv', nom:'Couverture',        debut:50, duree:15, critique:true },
      { id:'menu', nom:'Menuiseries (pose)',debut:65, duree:15, critique:true },
      { id:'vrd',  nom:'Réseaux (VRD)',     debut:5,  duree:15, critique:false, finAuPlusTard:80 },
      { id:'fab',  nom:'Fabrication menuiseries', debut:0, duree:45, critique:false, finAuPlusTard:65 }
    ],
    jours: 80,                        /* jours ouvrés (16 semaines, comme le phasage) — EXEMPLE */
    retardBeton: 2,                   /* jours d'arrêt du chantier pour intempéries (l'orage) — SCÉNARIO ; prévus au contrat comme cause légitime de retard (CCH L. 231-3 d) : non pénalisés — INTERPRÉTATION PÉDAGOGIQUE */
    creneauCharpente: 40,             /* le charpentier attend jusqu'au jour 41 inclus, sinon prochain créneau — SCÉNARIO */
    creneauSuivant: 12,               /* jours de décalage si le créneau est manqué — SCÉNARIO */
    prix: 450000,                     /* € HT, montant de la tranche « pavillon de consultation » — EXEMPLE */
    penaliteMin: 1/3000,              /* du montant HT de la tranche, par jour de retard (CCAG Travaux 2021, art. 19.2.3) */
    sourcePenalite: 'Code de la construction et de l’habitation, art. R. 231-14 (contrat de construction de maison individuelle) : pénalités de retard au moins égales à 1/3 000 du prix convenu par jour — cité par l’ANIL (Cass. civ. 3e, 22/11/2000) et par la réponse à la question écrite n° 15322, Assemblée nationale, JO du 9 juin 2003',
    sourceCauses: 'CCH, art. L. 231-3 d) (même réponse ministérielle, 2003) : seules les intempéries, la force majeure et le cas fortuit peuvent être prévus comme causes légitimes de retard',
    options: [
      { id:'attendre', t:'Attendre la livraison', s:'aucun surcoût immédiat', cout:0, gain:0 },
      { id:'murs', t:'Renforcer l’équipe des murs', s:'+2 maçons · 2 jours regagnés', cout:900, gain:2 },
      { id:'vrd', t:'Renforcer l’équipe des réseaux', s:'+1 ouvrier · tâche non critique', cout:400, gain:0 }
    ],
    sourceCPM: 'J. E. Kelley Jr. & M. R. Walker, « Critical-Path Planning and Scheduling », Proceedings of the Eastern Joint Computer Conference, 1959 : « A delay in a critical job will cause a comparable delay in the project completion time » ; coût d’un projet fonction décroissante de sa durée (« project cost curve »)'
  },

  /* ==================================================================
     STATION 5 (après le diagnostic) — QUEL ISOLANT ?
     Comparaison à performance d'hiver égale : 1 m² d'isolant de R = 5 m²·K/W
     (unité des FDES). Deux produits réels, deux déclarations environnementales.
     ================================================================== */
  isolants: {
    R: 5,
    laine: { nom:'Laine de verre', produit:'Isover IBR nu 200 mm', lambda:0.040, ep:200, masse:2.28, fossile:2.32, total:2.14, biogeneC:0.049,
      source:'FDES « IBR nu 200 mm — laine de verre R = 5 m²·K/W », Saint-Gobain Isover, INIES n° 20250242713 (mise à jour 16/05/2025) : λ = 0,040 W/(m·K), 2,278 kg/m², changement climatique A1-A3 = 2,14 kg CO2 éq./UD (fossile 2,32), carbone biogénique 0,049 kg C/UD' },
    bois: { nom:'Fibre de bois', produit:'STEICOflex (fibre de bois souple)', lambda:0.036, rho:50, fossileM3:35.9, totalM3:-47.8, biogeneCM3:22.4,
      source:'EPD « STEICOflex », STEICO SE, n° NEPD-11346-11346-2 (EPD Global, 27/03/2026, EN 15804+A2) : λ = 0,036 W/(m·K), 50 kg pour 1 m³, GWP-fossil A1-A3 = 35,9 kg CO2 éq./m³, GWP-total A1-A3 = −47,8, carbone biogénique 22,4 kg C/m³' },
    dephasage: 'Isolants biosourcés : déphasage « de 6 à 10 h, soit 2 à 3 fois plus que les laines minérales pour une même épaisseur »',
    sourceDephasage: 'CNDB, « Construction bois & isolants biosourcés » (juin 2021), diffusé par la DREAL Centre-Val de Loire, p. 4',
    reserve: 'Deux déclarations de bases différentes (INIES / EPD Global, ecoinvent) : comparaison indicative. Le carbone biogénique stocké est relâché en fin de vie si l’isolant est incinéré (module C3). Prix non chiffrés : à comparer sur devis.'
  },

  /* ==================================================================
     STATION 4 — DANS LE BON ORDRE (conducteur·rice de travaux)
     L'ordre suit l'échéancier légal du contrat de construction de maison
     individuelle : fondations, murs, mise hors d'eau, mise hors d'air.
     ================================================================== */
  ordre: {
    etapes: [
      { id: 'terrassement', nom: 'Terrassement',        detail: 'creuser les tranchées des fondations' },
      { id: 'fondations',   nom: 'Fondations',          detail: 'couler le béton dans les tranchées' },
      { id: 'murs',         nom: 'Murs',                detail: 'monter les murs en blocs' },
      { id: 'charpente',    nom: 'Charpente',           detail: 'poser les fermes du toit' },
      { id: 'couverture',   nom: 'Toiture',             detail: 'poser les tuiles : le pavillon est « hors d’eau »' },
      { id: 'menuiseries',  nom: 'Fenêtres et portes',  detail: 'fermer le pavillon : il est « hors d’air »' }
    ],
    retardErreur: 2,                 /* semaines par erreur — CHOIX DE JEU */
    dureePrevue: 16,                 /* semaines — CHOIX DE JEU, pour le calendrier affiché */
    source: 'Échéancier du contrat de construction de maison individuelle (art. R. 231-7 du Code de la construction et de l’habitation), cité dans la question orale n° 1879, Assemblée nationale, 2007 : achèvement des fondations, achèvement des murs, mise hors d’eau, achèvement des cloisons et mise hors d’air, puis travaux d’équipement'
  },

  /* ==================================================================
     STATION 5 — LA MAISON QUI GARDE LA CHALEUR (thermicien·ne)
     Mêmes données et même modèle que l'acte 6 de « La cuisine des
     matériaux » : régime permanent, 1D, Tse = Te + U·Rse·(Ti − Te).
     ================================================================== */
  thermique: {
    exterieur: -2,                   /* °C — SCÉNARIO d'hiver choisi par l'équipe, pas une donnée climatique */
    interieur: 20,                   /* °C — consigne de chauffage du scénario */
    Rsi: 0.13, Rse: 0.04, RsiToit: 0.10,
    sourceResistances: 'NF EN ISO 6946',
    murs: {
      nu:     { nom: 'Blocs béton, sans isolant', U: 2.8,
                source: 'Méthode 3CL-DPE 2021, arrêté du 31 mars 2021 (annexe 1), tableau des Umur0 — blocs de béton creux, ép. ≤ 20 cm, non isolé' },
      isole:  { nom: 'Blocs béton + isolant',      Rajoute: 2.9,
                source: 'Arrêté du 22 mars 2017 (RT existant élément par élément), murs en contact avec l’extérieur, zones H1–H2 : R ≥ 2,9 m²·K/W' }
    },
    fenetre: { U: 1.9, source: 'Arrêté du 22 mars 2017 — Uw ≤ 1,9 W/(m²·K)' },
    porte:   { U: 2.0, source: 'Arrêté du 22 mars 2017 — Ud ≤ 2 W/(m²·K)' },
    toiture: { R: 4.4, source: 'Arrêté du 22 mars 2017 — rampants de toiture, R ≥ 4,4 m²·K/W' },
    ponts: {
      longueur: 0.35, plancherBas: 0.40, toiture: 0.81, appui: 0.35, linteau: 0.10, tableau: 0.10, angle: 0.02,
      source: 'Règles Th-U, fascicule 5 « Ponts thermiques » — liaisons de maçonnerie non isolée',
      reserve: 'ψ de tableau et de linteau : valeur prise dans la plage 0–0,45 du fascicule.'
    },
    avertissement: 'Régime permanent, transmission seule : ni air, ni soleil, ni apports internes. Ponts thermiques étalés sur 0,35 m.'
  },


  /* ==================================================================
     STATION 5 — LE BÂTIMENT VIVANT (ingénieur·e jumeaux numériques)
     Courbes, heures, puissance maximale et coût d'intervention :
     DONNÉES DE SCÉNARIO (exemple), pas des mesures. La puissance du
     modèle reprend les pertes calculées en mission 4 (mur isolé).
     ================================================================== */
  jumeau: {
    consigne: 21, ouverture: 7.67, tFroid: 15, tau: 3.5, tauRetour: 1.2, maintenant: 14, finSimu: 20, Pmodele: 0.7, Pmax: 1.6, humidite: 52,
    alerte: 'Chambre 104', patient: true,
    pieces: [ { nom:'Séjour', sud:true, est:false, ecart:0.2 }, { nom:'Chambre 2', sud:true, est:true, ecart:0, alerte:true },
              { nom:'Cuisine', sud:false, est:false, ecart:0.4 }, { nom:'Chambre 1', sud:false, est:true, ecart:-0.2 } ],
    series: [
      { id:'temp', nom:'Température', unite:'°C', min:12, max:22, lecture:'Température : stable jusqu’à 7 h 40, puis une chute continue ; le modèle attend 21 °C.' },
      { id:'fenetre', nom:'Contact de fenêtre', unite:'0 fermée · 1 ouverte', min:-0.2, max:1.2, lecture:'Contact de fenêtre : ouverte depuis 7 h 40.' },
      { id:'humidite', nom:'Humidité du mur', unite:'%', min:30, max:90, lecture:'Humidité dans le mur : stable, autour de 52 %. Rien d’anormal de ce côté.' },
      { id:'puissance', nom:'Puissance de chauffage', unite:'kW (chambre)', min:0, max:2, lecture:'Puissance de chauffage : au maximum depuis 7 h 40, au-dessus du modèle.' } ],
    causes: [
      { t:'Radiateur en panne', s:'il ne chauffe plus', non:'Non : la puissance de chauffage a augmenté, le chauffage tourne à fond. Il n’est pas en panne.' },
      { t:'Fenêtre restée ouverte', s:'la chaleur s’échappe', ok:true, oui:'Exact : le contact indique la fenêtre ouverte depuis 7 h 40, au moment même où la température décroche. La chaleur de la pièce s’échappe par la fenêtre, et le chauffage force pour la remplacer.' },
      { t:'Infiltration d’eau dans le mur', s:'le mur est mouillé', non:'Non : l’humidité du mur est stable. Une infiltration la ferait monter.' } ],
    decisions: [
      { id:'prevenir', t:'Prévenir l’équipe soignante', s:'message : fermer la fenêtre', fermeture:14.25, cout:0, bilan:'Un message suffit : l’infirmière ferme la fenêtre en un quart d’heure, la chambre se réchauffe. Le plus rapide, le moins cher.' },
      { id:'technicien', t:'Envoyer le service technique', s:'intervention sur place', fermeture:16.5, cout:90, bilan:'Efficace, mais plus lent et plus coûteux : le technicien se déplace… pour fermer une fenêtre.' },
      { id:'consigne', t:'Monter la consigne à 24 °C', s:'chauffer plus fort', fermeture:null, consigne:24, cout:0, bilan:'Mauvaise idée : la fenêtre reste ouverte, le chauffage force pour rien et la chambre reste froide.' } ],
    meilleure:'prevenir',
    sourceDefinition:'ISO/IEC 30173:2023 « Digital twin — Concepts and terminology », 3.1.1 : représentation numérique d’une entité cible, avec des connexions de données qui font converger états physique et numérique à une fréquence de synchronisation adaptée',
    sourceChaire:'ESTP, chaire « Jumeaux numériques de la construction et des infrastructures dans leur environnement » (communiqué du 14/12/2021 ; page du 10/02/2026) : thèse « réconcilier les modèles réels et simulés – modèle énergétique d’un bâtiment » ; optimisation énergétique, gestion automatique des alertes'
  },

  /* ==================================================================
     ÉTAPE 1 — LE BUREAU D'ÉTUDES : gagner le marché de l'hôpital
     Prix, notes techniques, budget, pondération et formule de notation
     du prix : EXEMPLE PÉDAGOGIQUE (opération fictive). Règles : l'offre
     économiquement la plus avantageuse, avec des critères dont le prix
     (CCP, L2152-7) ; la qualité / valeur technique et les délais sont
     des critères possibles (R2152-7) ; une offre dont le prix excède
     les crédits budgétaires alloués est inacceptable (L2152-3).
     ================================================================== */
  bureau: {
    acheteur: 'Centre hospitalier (fictif)',
    objet: 'Extension : une aile d’hospitalisation R+1 de 20 chambres et un pavillon de consultation',
    poids: { technique: 0.60, prix: 0.40 },
    budget: 1.75,                       /* M€ HT, crédits alloués au marché — EXEMPLE */
    concurrents: [ { nom:'Entreprise A', prix:1.55, tech:13 }, { nom:'Entreprise B', prix:1.70, tech:15 } ],
    offres: [
      { id:'bas',  t:'Offre au plus bas', s:'1,45 M€ · mémoire technique minimal', prix:1.45, tech:9,
        memoire:'Planning sommaire ; rien sur le travail dans un hôpital qui reste ouvert (bruit, poussières, accès des urgences).' },
      { id:'etudiee', t:'Offre étudiée', s:'1,60 M€ · mémoire technique complet', prix:1.60, tech:17,
        memoire:'Phasage en site hospitalier occupé, bruit et poussières maîtrisés, planning détaillé, variante bas carbone.' },
      { id:'luxe', t:'Offre haut de gamme', s:'1,90 M€ · la meilleure technique', prix:1.90, tech:18,
        memoire:'Tout ce que propose l’offre étudiée, plus des équipements haut de gamme non demandés.' } ],
    gagnante: 'etudiee'
  },

  /* ==================================================================
     v22 — LE TRI DES DÉCHETS : huit flux (Code de l'environnement, D543-281)
     ================================================================== */
  tri: {
    flux: [ { id:'bois', nom:'Bois', coul:'#8B5A2B' }, { id:'metal', nom:'Métal', coul:'#5D6D7E' }, { id:'mineral', nom:'Fraction minérale', s:'béton, briques, tuiles', coul:'#9C8C74' },
            { id:'platre', nom:'Plâtre', coul:'#C9C3B4' }, { id:'papier', nom:'Papier', coul:'#2F6DB5' }, { id:'plastique', nom:'Plastique', coul:'#D9A21B' },
            { id:'verre', nom:'Verre', coul:'#2E8B57' }, { id:'textile', nom:'Textiles', coul:'#8E44AD' } ],
    dechets: [ { id:'placo', nom:'Chute de plaque de plâtre', flux:'platre' }, { id:'gravat', nom:'Morceau de béton démoli', flux:'mineral' },
               { id:'coffrage', nom:'Chute de bois de coffrage', flux:'bois' }, { id:'armature', nom:'Chutes d’armatures en acier', flux:'metal' } ],
    source: 'Code de l’environnement, art. D543-281 (déchets « 8 flux ») : papier, métal, plastique, verre, textiles, bois, fraction minérale et plâtre — fiche OPPBTP / PreventionBTP mise à jour le 6 janvier 2025 (texte de Légifrance non relu)'
  },
  /* v22 — le panneau du permis de construire, à l'entrée (Service-Public.fr, F1988, vérifié le 25 février 2026) : DONNÉES FICTIVES */
  permis: {
    beneficiaire: 'Centre hospitalier (fictif)', architecte: 'Atelier d’architecture (fictif)',
    numero: 'PC 000 000 26 00042', date: '14 mars 2026',
    nature: 'Extension de l’hôpital : aile d’hospitalisation R+1 de 20 chambres et pavillon de consultation',
    terrain: '3 600 m²', plancher: '1 250 m²', hauteur: '7,50 m', mairie: 'Mairie (fictive), 1 place de la Mairie',
    source: 'Service-Public.fr, fiche F1988 « Affichage de l’autorisation d’urbanisme » (vérifiée le 25 février 2026) : panneau rectangulaire d’au moins 80 cm, mentions obligatoires, mention « Droit de recours » (R600-1, R600-2 du code de l’urbanisme), lisible de la voie publique, pendant toute la durée des travaux'
  },
  /* v22 — la coordonnatrice SPS (Code du travail, L4532-2, L4532-4 ; INRS, « Cadre réglementaire de la coordination de sécurité ») */
  sps: {
    sources: [ 'Code du travail, L4532-2 : coordination « pour tout chantier de bâtiment ou de génie civil où sont appelés à intervenir plusieurs travailleurs indépendants ou entreprises »',
               'Code du travail, L4532-4 : « Le maître d’ouvrage désigne un coordonnateur en matière de sécurité et de protection de la santé »',
               'INRS (page mise à jour le 07/03/2013) : le coordonnateur « élabore le plan général de coordination », « veille à l’application correcte des mesures de coordination », reçoit les PPSPS des entreprises' ]
  },

  /* ==================================================================
     LES SCORES — barème du jeu (CHOIX DE JEU)
     ================================================================== */
  scores: { parStation: 1000 },

  /* les cartes métier, en deux phrases, pour des lycéens */
  metiers: {
    bureau:    { nom: 'Ingénieur·e d’études (bureau d’études)', autres: ['proposer des variantes pour optimiser la structure et les matériaux', 'réaliser les plans de coffrage', 'adapter les études sur le chantier'],
                 sourceAutres: 'Onisep, fiche « Ingénieur / Ingénieure structures » (relue le 8 décembre 2026)',
                 phrase: 'Répond aux appels d’offres ; puis, à partir des plans de l’architecte, calcule la structure et dessine les plans d’armatures.',
                 pasCa: 'Vous ne coulez pas le béton : vous décidez, au bureau, ce qui sera construit, comment, et à quel prix.',
                 levier: 'La maquette numérique (BIM) : tout le bâtiment est conçu et vérifié en 3D avant d’être construit.',
                 sourceLevier: 'France compétences, fiche RNCP40180 « Ingénieur diplômé de l’ESTP » (maquette BIM, jumeau numérique)',
                 formations: ['ingenieur'] },
    poutre:    { nom: 'Ingénieur·e essais et matériaux', autres: ['vérifier que les matériaux ont les propriétés attendues', 'faire des tests et des essais, le plus souvent en laboratoire', 'concevoir de nouveaux produits, faire évoluer les existants'],
                 sourceAutres: 'Onisep, fiche « Ingénieur / Ingénieure matériaux »',
                 phrase: 'Vérifie au laboratoire que les matériaux livrés ont les propriétés attendues, et fait évoluer les matériaux.',
                 pasCa: 'Vous ne fabriquez pas le béton : vous contrôlez, par l’essai, qu’il a la résistance prévue.',
                 levier: 'Construire avec moins de matière et des matériaux bas carbone : les seuils carbone de la RE2020 ont baissé en 2025 et baisseront encore jusqu’en 2031.',
                 sourceLevier: 'FFB, « Nouveaux seuils au 1er janvier 2025 pour les bâtiments soumis à la RE2020 »',
                 formations: ['ingenieur'] },
    dangers:   { nom: 'Chef·fe de chantier · préventeur·rice', autres: ['diriger les équipes, contrôler, coordonner les travaux', 'tenir à jour le planning d’avancement', 'réceptionner les travaux en fin de chantier'],
                 sourceAutres: 'Onisep, fiche « Chef / Cheffe de chantier »',
                 phrase: 'Organise le travail sur le terrain et veille à ce que chacun rentre chez soi en bonne santé.',
                 pasCa: 'Vous ne posez pas les blocs : vous organisez les équipes qui les posent, et leur sécurité.',
                 compagnons: 'Pour poser les blocs : CAP maçon, bac pro organisation et réalisation du gros œuvre (Onisep).',
                 levier: 'La prévention : dans le BTP, les chutes de hauteur sont la première cause de décès au travail (INRS). Un chantier sûr, cela s’organise.',
                 sourceLevier: 'INRS, « Chutes de hauteur — accidents du travail » (page mise à jour le 21/04/2023)',
                 formations: ['bachelorManager', 'ingenieur'] },
    geometre:  { nom: 'Géomètre-topographe', phrase: 'Mesure le terrain et implante le bâtiment au centimètre près, avant le premier coup de pelle.',
                 levier: 'Des instruments au millimètre : une station totale robotisée mesure les angles à 1″ et les distances à 1 mm + 2 ppm, et suit le prisme seule.',
                 sourceLevier: 'Trimble, fiche technique « Trimble S7 Total Station » (04/2015)',
                 formations: ['bachelorGeodata', 'ingenieur'] },
    ordre:     { nom: 'Conducteur·rice de travaux', autres: ['coordonner et diriger toutes les activités de construction', 'commander les matériaux, les matériels et les travaux aux sous-traitants', 'livrer l’ouvrage au client et clôturer le chantier'],
                 sourceAutres: 'Onisep, fiche « Conducteur / Conductrice de travaux »',
                 phrase: 'Planifie le chantier : qui fait quoi, dans quel ordre, avec quels engins, pour livrer à temps.',
                 pasCa: 'Vous ne conduisez pas la pelle : vous décidez quand elle passe, et à quel coût.',
                 levier: 'Le chemin critique : savoir où un jour de retard coûte, et où accélérer vaut son prix (méthode publiée en 1959 par Kelley, de Remington Rand, et Walker, de du Pont).',
                 sourceLevier: 'Kelley & Walker, « Critical-Path Planning and Scheduling », Eastern Joint Computer Conference, 1959',
                 formations: ['bachelorManager', 'ingenieur'] },
    jumeau:    { nom: 'Ingénieur·e jumeaux numériques', autres: ['mettre en place la maquette numérique (BIM) d’un projet', 'normaliser les échanges d’informations entre les acteurs', 'du relevé des données jusqu’au compte rendu (reporting)'],
                 sourceAutres: 'Onisep, fiche « BIM manager / Manageuse » (métier voisin)',
                 phrase: 'Relie le bâtiment réel à son double numérique : capteurs, modèles et données pour piloter énergie, confort et maintenance.',
                 pasCa: 'Vous ne réparez pas le radiateur : vous voyez le problème avant tout le monde, et vous choisissez la bonne réponse.',
                 levier: 'Les jumeaux numériques au service de la décarbonation : optimisation énergétique des bâtiments et gestion automatique des alertes (chaire de recherche de l’ESTP).',
                 sourceLevier: 'ESTP, chaire « Jumeaux numériques de la construction et des infrastructures dans leur environnement » (2021)',
                 formations: ['jumeaux', 'ingenieur'] },
    thermique: { nom: 'Ingénieur·e thermicien·ne', autres: ['étudier comment réduire la consommation d’énergie', 'intégrer les énergies renouvelables (pompes à chaleur…)', 'étude thermique réglementaire, simulation, labels'],
                 sourceAutres: 'Onisep, fiche « Ingénieur / Ingénieure efficacité énergétique du bâtiment »',
                 phrase: 'Rend les bâtiments confortables l’hiver comme l’été, en consommant le moins d’énergie possible.',
                 pasCa: 'Vous ne posez pas l’isolant : vous trouvez où passe la chaleur, et vous prescrivez la solution.',
                 levier: 'Isolants biosourcés et sobriété : les exigences de la RE2020 se renforcent tous les trois ans, jusqu’en 2028 pour l’énergie et 2031 pour le carbone.',
                 sourceLevier: 'FFB, « Nouveaux seuils au 1er janvier 2025 pour les bâtiments soumis à la RE2020 »',
                 formations: ['ingenieur', 'ingenieurEnergetique', 'bachelorEnergetique'] }
  },

  /* ==================================================================
     LES FORMATIONS DE L'ESTP (noms exacts relevés sur estp.fr le
     2 décembre 2026). Le lien métier → formation est une PROPOSITION
     de l'équipe pédagogique, à valider.
     ================================================================== */
  formations: {
    jumeaux:          { nom: 'Spécialité Jumeaux numériques', detail: 'ESTP · intitulé communiqué par l’équipe pédagogique', campus: '', orleans: false },
    ingenieur:        { nom: 'Programme Grande École ingénieur', detail: '3 ans après un bac+2 · titre d’ingénieur CTI (bac+5)', campus: 'Orléans', orleans: true },
    bachelorManager:  { nom: 'Bachelor Sciences & ingénierie – Manager de la construction', detail: '3 ans · bac+3, grade de licence', campus: 'Orléans', orleans: true },
    bachelorGeodata:  { nom: 'Bachelor Sciences & ingénierie – GéoData & Génie civil', detail: '3 ans · bac+3, grade de licence', campus: 'Cachan', orleans: false },
    ingenieurEnergetique: { nom: 'Ingénieur de spécialité énergétique de la construction', detail: '3 ans · bac+5', campus: 'Cachan', orleans: false },
    bachelorEnergetique:  { nom: 'Bachelor Génie énergétique des bâtiments', detail: '3 ans · bac+3, grade de licence', campus: 'Cachan', orleans: false },
    sources: [
      'estp.fr, « Formations ingénieurs » : Programme Grande École ingénieur (campus Cachan, Dijon, Orléans, Troyes ; 3 ans ; bac+5, titre d’ingénieur CTI)',
      'estp.fr, « Bac+3 – Bachelor grade de licence » : Bachelor Sciences & ingénierie – Manager de la construction (Cachan, Dijon, Orléans ; 3 ans ; grade de licence ; 1re année via Parcoursup)',
      'Onisep, « Diplôme d’ingénieur de l’ESTP » : accès après un bac+2 (cursus en 3 ans), grade de master'
    ]
  }
};
