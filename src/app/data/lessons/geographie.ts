import { chapterSources } from './sources'
import type { StoredLesson } from './types'

const sources = chapterSources(['annexeA', 'raps3eme', 'peT9', 'instat'])

export const GEOGRAPHIE_LESSONS: StoredLesson[] = [
  {
    subjectId: 'geographie',
    chapterId: 'economie-malgache',
    objective:
      'Présenter les conditions et les caractères de l’économie malgache : régions naturelles et potentiels, population, sous-développement, dépendance et structure par secteurs.',
    sections: [
      {
        title: 'Les régions naturelles et leurs potentiels économiques',
        kind: 'pedagogique',
        paragraphs: [
          'La répartition annuelle de 3ème (RAPS 3ème 2024-2025, GEOGRAPHIE) retient quatre grands ensembles naturels : le Nord, l’Ouest, l’Est et le Sud. Chacun présente des milieux et des potentiels économiques différents.',
          'Le potentiel économique d’une région dépend de son relief, de son climat, de ses sols, de son hydrographie et de sa position par rapport à la mer. Pour étudier une région, on décrit ces éléments, puis on relie les activités possibles (agriculture, élevage, pêche, forêt, mines, tourisme) aux atouts et aux contraintes du milieu.',
          'Le programme demande d’étudier les régions naturelles et leurs potentiels. Les données précises sur chaque région (productions, surfaces, populations) ne sont pas fournies et ne sont pas inventées ici.',
        ],
        bullets: [
          'Quatre ensembles cités par la RAPS : Nord, Ouest, Est, Sud.',
          'Potentiel économique = ressources du milieu + possibilités d’exploitation.',
          'Décrire le milieu (relief, climat, sols, eau, littoral) avant d’expliquer les activités.',
        ],
      },
      {
        title: 'La population malgache',
        kind: 'pedagogique',
        paragraphs: [
          'La RAPS 3ème demande d’étudier la population malgache sous trois angles : le nombre, le rythme de croissance et le temps de doublement ; la composition et la structure (pyramide des âges) ; la répartition spatiale (densité).',
          'Le temps de doublement est le temps qu’il faudrait pour que la population double si son rythme de croissance restait constant. La pyramide des âges représente la répartition de la population par âge et par sexe. La densité est le nombre d’habitants par unité de surface.',
          'Ces outils servent à comprendre la demande de services (écoles, santé, emplois) et la répartition des activités. Aucun chiffre de population n’est fourni dans les documents joints : les valeurs exactes doivent être reprises d’une publication datée de l’INSTAT.',
        ],
        bullets: [
          'Nombre, rythme de croissance, temps de doublement.',
          'Composition et structure : pyramide des âges.',
          'Répartition spatiale : densité = habitants ÷ superficie.',
          'Chiffres : à chercher dans une publication datée de l’INSTAT.',
        ],
      },
      {
        title: 'Les caractères généraux de l’économie malgache',
        kind: 'pedagogique',
        paragraphs: [
          'Le programme retient deux caractères généraux : une économie sous-développée et une économie dépendante. Ces caractères s’étudient avec des indicateurs et des faits précis.',
          'Le sous-développement est analysé à travers l’alimentation (malnutrition et sous-alimentation), le PIB et le PNB par habitant, et l’indicateur de développement humain (IDH). Le PIB mesure la production de richesses sur un territoire ; le PNB par habitant rapporte le revenu national à la population ; l’IDH combine en général santé, éducation et niveau de vie.',
          'La dépendance est financière (aides et dettes), technologique (recours aux techniques étrangères) et commerciale (dépendance aux marchés extérieurs pour les produits exportés ou importés). Ces notions doivent être illustrées par des données officielles datées.',
        ],
        bullets: [
          'Économie sous-développée : malnutrition, sous-alimentation, faible PIB et PNB par habitant, IDH.',
          'PIB : production intérieure ; PNB par habitant : revenu national par habitant.',
          'Dépendance financière : aides et dettes.',
          'Dépendance technologique : recours aux techniques extérieures.',
          'Dépendance commerciale : échanges tournés vers l’extérieur.',
        ],
      },
      {
        title: 'La structure de l’économie malgache',
        kind: 'pedagogique',
        paragraphs: [
          'La RAPS 3ème présente la structure de l’économie malgache autour de trois secteurs : le secteur primaire (agriculture, élevage, pêche, forêt, mines), le secteur secondaire (industrie et transformation) et le secteur tertiaire (commerce, transports, services, tourisme, télécommunications).',
          'Le programme cite aussi le Programme d’ajustement structurel (PAS) et la privatisation. Le PAS est un ensemble de réformes économiques demandées par des bailleurs internationaux ; la privatisation consiste à transférer au secteur privé des entreprises publiques.',
          'Pour analyser la structure, on compare la part de chaque secteur dans la production et dans l’emploi. Aucune part chiffrée n’est donnée ici : les valeurs exactes manquent.',
        ],
        bullets: [
          'Primaire : agriculture, élevage, pêche, forêt, mines.',
          'Secondaire : industrie, transformation, bâtiment.',
          'Tertiaire : commerce, transports, services, tourisme, télécommunications.',
          'PAS : programme d’ajustement structurel ; privatisation : transfert d’entreprises publiques au privé.',
        ],
      },
      {
        title: 'Chiffres et données : à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'La RAPS 3ème 2024-2025 fixe le périmètre du thème, mais ne contient aucune statistique. Les documents fournis ne donnent ni population, ni taux de croissance, ni PIB, ni part des secteurs.',
          'Toute donnée chiffrée sur ce chapitre devra être reprise d’une publication datée et officielle (INSTAT, ministère de l’Économie et des Finances, ministères sectoriels). Une donnée nationale ne doit pas être attribuée à une région sans source régionale.',
        ],
      },
    ],
    keyPoints: [
      'La RAPS 3ème retient quatre grands ensembles naturels : Nord, Ouest, Est, Sud.',
      'La population s’étudie par le nombre, la croissance, le temps de doublement, la pyramide des âges et la densité.',
      'Caractères de l’économie : sous-développement (alimentation, PIB/PNB par habitant, IDH) et dépendance financière, technologique et commerciale.',
      'Structure : secteur primaire, secondaire et tertiaire ; le programme cite le PAS et la privatisation.',
      'Les statistiques précises ne sont pas fournies : elles restent à vérifier dans les sources officielles.',
    ],
    fiche: [
      'Régions naturelles (RAPS) : Nord, Ouest, Est, Sud ; potentiels liés au milieu.',
      'Population : nombre, croissance, temps de doublement, pyramide des âges, densité.',
      'Sous-développement : malnutrition, PIB et PNB/habitant, IDH.',
      'Dépendance : financière (aides, dettes), technologique, commerciale.',
      'Secteurs : primaire (agriculture, élevage, pêche, mines), secondaire (industrie), tertiaire (services).',
      'PAS et privatisation cités par la RAPS.',
      'Chiffres : à vérifier (INSTAT, MEF).',
    ],
    recall: [
      {
        question: 'Quelles régions naturelles la répartition annuelle de 3ème retient-elle ?',
        answer: 'Le Nord, l’Ouest, l’Est et le Sud.',
      },
      {
        question: 'Que mesure la densité de population ?',
        answer: 'Le nombre d’habitants par unité de surface.',
      },
      {
        question: 'Cite les trois formes de dépendance économique citées par le programme.',
        answer: 'La dépendance financière (aides et dettes), technologique et commerciale.',
      },
      {
        question: 'Quelle est la différence entre PIB et PNB par habitant ?',
        answer: 'Le PIB mesure la production réalisée sur le territoire ; le PNB par habitant rapporte le revenu national à la population.',
      },
      {
        question: 'Pourquoi ce chapitre ne donne-t-il aucun chiffre sur Madagascar ?',
        answer: 'Parce que les documents fournis ne contiennent aucune statistique : les chiffres doivent venir de publications officielles datées.',
      },
    ],
    sources,
  },
  {
    subjectId: 'geographie',
    chapterId: 'activites-agricoles',
    objective:
      'Décrire les activités agricoles malgaches (agriculture, élevage, pêche, forêt), leurs faiblesses et les solutions proposées par le programme de 3ème.',
    sections: [
      {
        title: 'Une agriculture diversifiée',
        kind: 'pedagogique',
        paragraphs: [
          'L’agriculture malgache produit des cultures vivrières, des cultures industrielles et des cultures d’exportation. Le programme y ajoute les produits de l’élevage, de la pêche et de la forêt.',
          'Les modes de culture sont variés : agriculture sur brûlis, riziculture irriguée, cultures sur tanety (terres non irriguées). On distingue aussi les petites et les grandes exploitations. La RAPS 3ème demande de décrire cette diversité.',
          'Les cultures vivrières servent d’abord à l’alimentation des ménages ; les cultures industrielles et d’exportation sont destinées à la transformation ou à la vente à l’étranger.',
        ],
        bullets: [
          'Cultures vivrières, industrielles, d’exportation.',
          'Modes de culture : brûlis, riziculture irriguée, cultures sur tanety.',
          'Petites et grandes exploitations.',
          'Produits de l’élevage, de la pêche et de la forêt.',
        ],
      },
      {
        title: 'L’élevage et la pêche',
        kind: 'pedagogique',
        paragraphs: [
          'L’élevage comprend les animaux d’élevage (bovins, porcins, ovins, caprins, volailles) et deux types principaux : l’élevage traditionnel et l’élevage moderne. Le programme demande d’identifier les principales zones d’élevage.',
          'La pêche se pratique en eau douce et en mer. On distingue la pêche traditionnelle, la pêche moderne ou industrielle, l’aquaculture, la pisciculture en étang et la rizipisciculture (élevage de poissons dans les rizières).',
          'La RAPS demande aussi d’étudier les principales zones de pêche, la nature de la production, les sociétés de pêche et le commerce des produits de pêche.',
        ],
        bullets: [
          'Élevage : bovins, porcins, ovins, caprins, volailles ; traditionnel ou moderne.',
          'Pêche : traditionnelle (eau douce et mer), moderne ou industrielle.',
          'Aquaculture, pisciculture en étang, rizipisciculture.',
          'Commerce des produits de pêche.',
        ],
      },
      {
        title: 'L’exploitation de la forêt',
        kind: 'pedagogique',
        paragraphs: [
          'La forêt fournit du bois et des produits accessoires, ainsi que des plantes médicinales. Le programme cite ces produits parmi les ressources étudiées.',
          'Les problèmes de la forêt malgache sont liés au défrichement, aux coupes abusives et au charbonnage, ainsi qu’à l’insuffisance du reboisement. Ces causes doivent être reliées à la question de la conservation des ressources.',
        ],
        bullets: [
          'Produits : bois, produits accessoires, plantes médicinales.',
          'Problèmes : défrichement, coupes abusives, charbonnage.',
          'Insuffisance du reboisement.',
        ],
      },
      {
        title: 'Les faiblesses de l’agriculture malgache et les solutions',
        kind: 'pedagogique',
        paragraphs: [
          'La RAPS 3ème liste des causes de faiblesse : faiblesse des rendements et de la productivité, manque de motivation des producteurs, insuffisance de l’encadrement, instabilité des prix, faible rapport entre industrie et agriculture, aléas climatiques et fléaux naturels (cyclones, érosion, criquets).',
          'Le programme retient deux conséquences : l’agriculture n’assure pas les besoins fondamentaux (auto-suffisance alimentaire non effective) et les recettes de devises tirées des produits agricoles sont insuffisantes.',
          'Les solutions proposées dans le programme sont l’augmentation des rendements et des surfaces cultivées, l’amélioration des conditions de travail des producteurs et la diversification des cultures d’exportation. Ces solutions sont des orientations générales à discuter avec des exemples documentés.',
        ],
        bullets: [
          'Causes : rendements faibles, encadrement insuffisant, prix instables, aléas climatiques, faible lien avec l’industrie.',
          'Conséquences : insécurité alimentaire, rentrée insuffisante de devises.',
          'Solutions : hausse des rendements et des surfaces, conditions de travail, diversification des cultures d’exportation.',
        ],
      },
      {
        title: 'Chiffres et données régionales : à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'La RAPS 3ème fixe les notions mais ne fournit ni productions, ni rendements, ni zones précises. Ce chapitre ne cite donc aucun chiffre et aucune liste de sociétés ou de zones.',
          'Les productions et les zones citées dans le programme (vanille, girofle, café, riz, etc.) devront être confirmées et localisées à partir de publications datées de l’INSTAT et des ministères compétents. Aucune donnée nationale n’est attribuée à une région sans source régionale.',
        ],
      },
    ],
    keyPoints: [
      'L’agriculture comprend des cultures vivrières, industrielles et d’exportation, avec des modes de culture variés.',
      'L’élevage est traditionnel ou moderne ; la pêche est traditionnelle, industrielle ou d’aquaculture.',
      'La forêt fournit bois, produits accessoires et plantes médicinales ; elle subit défrichement, coupes abusives et charbonnage.',
      'Faiblesses : rendements, encadrement, prix, aléas climatiques, faible lien avec l’industrie.',
      'Solutions : rendements et surfaces, conditions de travail, diversification des cultures d’exportation.',
      'Les chiffres et les zones restent à vérifier dans les sources officielles.',
    ],
    fiche: [
      'Agriculture : vivrière, industrielle, exportation ; brûlis, riziculture irriguée, tanety ; petites et grandes exploitations.',
      'Élevage : bovins, porcins, ovins, caprins, volailles ; traditionnel/moderne.',
      'Pêche : traditionnelle (eau douce, mer), moderne/industrielle, aquaculture, pisciculture, rizipisciculture.',
      'Forêt : bois, produits accessoires, plantes médicinales ; défrichement, coupes abusives, charbonnage, reboisement insuffisant.',
      'Faiblesses : rendements, productivité, motivation, encadrement, prix, industrie, aléas climatiques.',
      'Solutions : rendements et surfaces, conditions de travail, diversification des exportations.',
      'Chiffres et zones : à vérifier (INSTAT, ministères).',
    ],
    recall: [
      {
        question: 'Cite trois modes de culture étudiés dans le programme de 3ème.',
        answer: 'L’agriculture sur brûlis, la riziculture irriguée et les cultures sur tanety.',
      },
      {
        question: 'Quels sont les deux grands types d’élevage ?',
        answer: 'L’élevage traditionnel et l’élevage moderne.',
      },
      {
        question: 'Quels problèmes de la forêt la RAPS cite-t-elle ?',
        answer: 'Le défrichement, les coupes abusives, le charbonnage et l’insuffisance du reboisement.',
      },
      {
        question: 'Cite trois causes de faiblesse de l’agriculture malgache.',
        answer: 'Par exemple : faiblesse des rendements, insuffisance de l’encadrement, aléas climatiques.',
      },
      {
        question: 'Quelles solutions le programme propose-t-il pour l’agriculture ?',
        answer: 'Augmenter les rendements et les surfaces, améliorer les conditions de travail et diversifier les cultures d’exportation.',
      },
    ],
    sources,
  },
  {
    subjectId: 'geographie',
    chapterId: 'activites-industrielles',
    objective:
      'Décrire les activités industrielles malgaches : types d’industries, matières premières et énergie, répartition spatiale, structures et problèmes de l’industrialisation.',
    sections: [
      {
        title: 'Les types d’industries',
        kind: 'pedagogique',
        paragraphs: [
          'Le programme de 3ème distingue plusieurs types d’industries : l’industrie agroalimentaire (transformation des produits agricoles), l’industrie extractive (exploitation du sous-sol) et l’industrie textile. Il cite aussi d’autres types d’industrie, comme l’industrie mécanique et l’industrie chimique.',
          'On classe aussi les industries selon leur position dans la chaîne de production : industries de biens de consommation, industries de biens d’équipement, industries de transformation.',
        ],
        bullets: [
          'Agroalimentaire : transformation des produits agricoles.',
          'Extractive : exploitation du sous-sol.',
          'Textile ; mécanique ; chimique.',
          'Biens de consommation, biens d’équipement, transformation.',
        ],
      },
      {
        title: 'Matières premières et énergie',
        kind: 'pedagogique',
        paragraphs: [
          'L’industrie a besoin de matières premières et d’énergie. Les matières premières sont agricoles (produits de l’agriculture et de l’élevage) ou minérales (minerais). Les sources d’énergie peuvent être hydrauliques, thermiques, solaires, éoliennes ou issues de la biomasse.',
          'Le programme demande d’étudier les matières premières agricoles, les matières premières minérales et les sources d’énergie. Le choix des localisations industrielles dépend souvent de la proximité de ces ressources, des transports et de l’énergie.',
        ],
        bullets: [
          'Matières premières agricoles et minérales.',
          'Énergies : hydraulique, thermique, solaire, éolienne, biomasse.',
          'L’énergie fait partie des facteurs d’implantation industrielle.',
        ],
      },
      {
        title: 'Répartition spatiale et structures des industries',
        kind: 'pedagogique',
        paragraphs: [
          'La répartition spatiale des industries dépend de facteurs d’implantation (matières premières, énergie, main-d’œuvre, transports, marchés, capitaux). Le programme demande d’étudier ces facteurs et les principaux centres et foyers industriels.',
          'Les structures industrielles comprennent les grandes entreprises, les petites et moyennes industries (PMI) et petites et moyennes entreprises (PME), ainsi que le secteur artisanal. Chaque catégorie a des atouts et des limites.',
          'Les noms des centres industriels et les parts de chaque catégorie ne sont pas fournis dans les documents joints : ils devront être vérifiés sur des cartes et des publications officielles.',
        ],
        bullets: [
          'Facteurs d’implantation : matières premières, énergie, main-d’œuvre, transports, marchés, capitaux.',
          'Structures : grandes entreprises, PMI/PME, secteur artisanal.',
          'Principaux centres et foyers industriels : à localiser sur document officiel.',
        ],
      },
      {
        title: 'Les problèmes de l’industrialisation et les perspectives',
        kind: 'pedagogique',
        paragraphs: [
          'Le programme liste les problèmes de l’industrialisation : problèmes de matières premières et de main-d’œuvre, problèmes de capitaux, problèmes de débouchés et problèmes de communication.',
          'Il demande aussi d’envisager les perspectives d’avenir. Parmi les pistes figurent la transformation locale des produits, la formation de la main-d’œuvre et l’amélioration des infrastructures. Ces pistes restent des orientations générales à appuyer sur des exemples documentés.',
        ],
        bullets: [
          'Problèmes : matières premières et main-d’œuvre, capitaux, débouchés, communication.',
          'Perspectives : transformer sur place, former la main-d’œuvre, améliorer les infrastructures.',
        ],
      },
      {
        title: 'Chiffres et localisations : à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'La RAPS 3ème fixe le thème, mais ne donne ni liste d’entreprises, ni carte, ni chiffre de production. Ce chapitre ne cite donc aucun nom d’entreprise ni aucun centre industriel précis.',
          'Les localisations, les productions et les parts des PMI/PME devront être reprises de cartes et de publications datées et officielles (INSTAT, ministères, opérateurs). Aucune donnée nationale n’est attribuée à une région sans source régionale.',
        ],
      },
    ],
    keyPoints: [
      'Types d’industries : agroalimentaire, extractive, textile, mécanique, chimique.',
      'L’industrie combine matières premières (agricoles ou minérales) et sources d’énergie.',
      'La répartition spatiale dépend de facteurs d’implantation : ressources, énergie, main-d’œuvre, transports, marchés, capitaux.',
      'Structures : grandes entreprises, PMI/PME, secteur artisanal.',
      'Problèmes : matières premières et main-d’œuvre, capitaux, débouchés, communication.',
      'Chiffres et localisations : à vérifier dans les sources officielles.',
    ],
    fiche: [
      'Industries : agroalimentaire, extractive, textile, mécanique, chimique.',
      'Matières premières : agricoles et minérales ; énergies : hydraulique, thermique, solaire, éolienne, biomasse.',
      'Facteurs d’implantation : matières premières, énergie, main-d’œuvre, transports, marchés, capitaux.',
      'Structures : grandes entreprises, PMI/PME, artisanat.',
      'Problèmes : matières premières, main-d’œuvre, capitaux, débouchés, communication.',
      'Centres et chiffres : à vérifier (INSTAT, ministères).',
    ],
    recall: [
      {
        question: 'Cite quatre types d’industries étudiés dans le programme.',
        answer: 'Par exemple : agroalimentaire, extractive, textile et chimique.',
      },
      {
        question: 'Quelles sont les deux grandes catégories de matières premières industrielles citées ?',
        answer: 'Les matières premières agricoles et les matières premières minérales.',
      },
      {
        question: 'Cite trois facteurs d’implantation des industries.',
        answer: 'Par exemple : la proximité des matières premières, l’énergie et les transports.',
      },
      {
        question: 'Quelles sont les trois structures d’entreprises citées par le programme ?',
        answer: 'Les grandes entreprises, les PMI/PME et le secteur artisanal.',
      },
      {
        question: 'Cite trois problèmes de l’industrialisation malgache selon la RAPS.',
        answer: 'Par exemple : les capitaux, les débouchés et la communication.',
      },
    ],
    sources,
  },
  {
    subjectId: 'geographie',
    chapterId: 'transports-commerce-tourisme',
    objective:
      'Étudier les transports et la communication, le commerce intérieur et extérieur, ainsi que le tourisme à Madagascar, à partir du programme de 3ème.',
    sections: [
      {
        title: 'Les transports et la communication',
        kind: 'pedagogique',
        paragraphs: [
          'La RAPS 3ème demande d’étudier le réseau routier, les voies ferrées, le transport aérien, les voies d’eau et les transports maritimes, ainsi que la télécommunication.',
          'Chaque mode de transport a ses caractéristiques : la route assure une desserte fine du territoire, le rail convient aux charges lourdes sur de longues distances, le transport maritime domine les échanges lointains et volumineux, le transport aérien est rapide mais coûteux. Les voies d’eau intérieures sont utilisées là où elles existent.',
          'Les transports relient les lieux de production aux marchés et conditionnent le coût des échanges. Le programme demande d’en étudier l’organisation et les limites.',
        ],
        bullets: [
          'Réseau routier, voies ferrées, transport aérien, voies d’eau, transports maritimes.',
          'Télécommunications : téléphone, internet, radio, télévision.',
          'Enclavement : difficulté d’accès d’une zone mal desservie.',
        ],
      },
      {
        title: 'Le commerce intérieur',
        kind: 'pedagogique',
        paragraphs: [
          'Le commerce intérieur assure la distribution des produits sur le marché national. Son organisation fait intervenir producteurs, grossistes, détaillants et marchés locaux.',
          'La RAPS demande d’étudier son organisation et ses problèmes. Les problèmes cités dans les manuels portent souvent sur les circuits de distribution et les coûts de transport ; ils doivent être vérifiés dans des documents officiels.',
        ],
        bullets: [
          'Commerce intérieur : distribution des produits sur le territoire national.',
          'Acteurs : producteurs, grossistes, détaillants, marchés.',
          'Organisation et problèmes : à étudier avec des exemples documentés.',
        ],
      },
      {
        title: 'Le commerce extérieur',
        kind: 'pedagogique',
        paragraphs: [
          'Le commerce extérieur comprend les importations (achats à l’étranger) et les exportations (ventes à l’étranger). La RAPS demande d’étudier les produits échangés, les pays partenaires, les acteurs du commerce (sociétés import/export) et les difficultés du commerce extérieur.',
          'La balance commerciale compare la valeur des exportations et celle des importations. Elle est excédentaire si les exportations dépassent les importations, déficitaire dans le cas contraire.',
          'Aucune valeur de produit, aucun pays partenaire et aucun nom de société ne sont fournis dans les documents joints : ces éléments restent à vérifier.',
        ],
        bullets: [
          'Exportations : biens et services vendus à l’étranger.',
          'Importations : biens et services achetés à l’étranger.',
          'Balance commerciale = exportations − importations.',
          'Acteurs : sociétés import/export, douanes, transporteurs.',
        ],
      },
      {
        title: 'Le tourisme à Madagascar',
        kind: 'pedagogique',
        paragraphs: [
          'La RAPS 3ème demande d’étudier les ressources touristiques, l’évolution du flux des touristes et les avantages et inconvénients du tourisme.',
          'Le tourisme peut créer des emplois et des devises, mais il peut aussi dépendre de la saison, peser sur l’environnement et nécessiter des infrastructures. Ces avantages et inconvénients doivent être illustrés par des exemples documentés.',
          'Les chiffres du flux touristique ne sont pas fournis : ils devront provenir de publications officielles datées.',
        ],
        bullets: [
          'Ressources touristiques : patrimoine naturel et culturel.',
          'Flux touristique : évolution à suivre avec des données officielles.',
          'Avantages : emplois, devises ; inconvénients : saisonnalité, pression sur l’environnement, besoins en infrastructures.',
        ],
      },
      {
        title: 'Chiffres et données : à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'La RAPS 3ème fixe le thème, mais ne contient ni longueur de réseau, ni trafic, ni liste de pays partenaires, ni chiffre de touristes. Ce chapitre ne cite donc aucune donnée chiffrée malgache.',
          'Ces éléments devront être repris de publications datées et officielles (INSTAT, ministères compétents, douanes). Aucune donnée nationale n’est attribuée à une région sans source régionale.',
        ],
      },
    ],
    keyPoints: [
      'Transports étudiés : route, rail, aérien, voies d’eau et maritime ; s’y ajoute la télécommunication.',
      'Le commerce intérieur distribue les produits sur le marché national.',
      'Le commerce extérieur comprend importations et exportations ; balance commerciale = exportations − importations.',
      'Le programme étudie les produits échangés, les pays partenaires, les acteurs et les difficultés.',
      'Le tourisme s’étudie par ses ressources, l’évolution des flux, ses avantages et ses inconvénients.',
      'Les chiffres et les acteurs précis restent à vérifier dans les sources officielles.',
    ],
    fiche: [
      'Transports : route, rail, aérien, voies d’eau, maritime ; télécommunication.',
      'Route = desserte fine ; rail = charges lourdes ; maritime = volume ; aérien = rapidité.',
      'Commerce intérieur : distribution nationale ; organisation et problèmes.',
      'Commerce extérieur : importations/exportations, pays partenaires, sociétés import/export, difficultés.',
      'Balance commerciale = X − M (excédent ou déficit).',
      'Tourisme : ressources, flux, avantages (emplois, devises) et inconvénients (saisonnalité, environnement).',
      'Chiffres : à vérifier (INSTAT, ministères, douanes).',
    ],
    recall: [
      {
        question: 'Quels modes de transport la RAPS 3ème demande-t-elle d’étudier ?',
        answer: 'Le réseau routier, les voies ferrées, le transport aérien, les voies d’eau et les transports maritimes.',
      },
      {
        question: 'Comment calcule-t-on la balance commerciale ?',
        answer: 'Exportations moins importations.',
      },
      {
        question: 'Quand la balance commerciale est-elle déficitaire ?',
        answer: 'Quand les importations dépassent les exportations.',
      },
      {
        question: 'Quels aspects du tourisme le programme demande-t-il d’étudier ?',
        answer: 'Les ressources touristiques, l’évolution du flux des touristes, les avantages et les inconvénients du tourisme.',
      },
      {
        question: 'Pourquoi ce chapitre ne donne-t-il pas de chiffres sur les transports ou le tourisme ?',
        answer: 'Parce que les documents fournis ne contiennent aucune statistique : les chiffres doivent venir de publications officielles datées.',
      },
    ],
    sources,
  },
]
