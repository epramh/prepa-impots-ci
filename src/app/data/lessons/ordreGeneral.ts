import { chapterSources } from './sources'
import type { StoredLesson } from './types'

const sources = chapterSources(['avis'])

export const ORDRE_GENERAL_LESSONS: StoredLesson[] = [
  {
    subjectId: 'ordre-general',
    chapterId: 'composition',
    objective:
      'Préparer la composition d’ordre général en malagasy ou en français : analyser un sujet général, construire un devoir structuré et tenir les 3 heures de l’épreuve.',
    sections: [
      {
        title: 'L’épreuve officielle d’ordre général',
        kind: 'pedagogique',
        paragraphs: [
          'L’avis de concours (article 8, concours direct, Contributions indirectes) prévoit une composition en malagasy ou en français sur un sujet d’Ordre Général. Le candidat choisit donc la langue de sa composition.',
          'L’épreuve dure 3 heures (de 08 h 30 à 11 h 30), le lundi 21 décembre 2026. Son coefficient est 02. Chaque épreuve est notée de 00 à 20 et une note inférieure à 07 sur 20 est éliminatoire.',
          'Une composition est un devoir rédigé qui répond à une question ou à un sujet proposé. Elle se juge sur trois aspects : le respect du sujet, l’organisation des idées et la qualité de la langue.',
        ],
        bullets: [
          'Épreuve écrite, langue au choix : malagasy ou français.',
          'Durée : 3 heures. Coefficient : 02.',
          'Sujet d’Ordre Général : la consigne exacte est lue dans l’énoncé du jour.',
        ],
      },
      {
        title: 'Analyser le sujet et bâtir le plan',
        kind: 'pedagogique',
        paragraphs: [
          'Avant d’écrire, analyser le sujet au brouillon : repérer les mots clés, le verbe d’action et les limites du sujet. Reformuler le sujet en une phrase permet de vérifier qu’on l’a compris.',
          'Noter ensuite les idées en vrac, puis les classer en deux ou trois parties. Chaque partie regroupe les idées proches ; chaque idée doit pouvoir être expliquée puis illustrée par un exemple.',
        ],
        bullets: [
          'Reformuler le sujet et repérer ce qu’il demande exactement.',
          'Classer les idées en deux ou trois parties équilibrées.',
          'Prévoir pour chaque idée une explication et un exemple.',
          'Éviter le hors-sujet : tout paragraphe doit servir le sujet.',
        ],
      },
      {
        title: 'La structure du devoir',
        kind: 'pedagogique',
        paragraphs: [
          'Une composition comporte une introduction, un développement en deux ou trois parties, puis une conclusion.',
          'L’introduction amène le sujet, le pose clairement et annonce le plan. Le développement consacre un paragraphe à chaque idée principale, avec une transition vers la suite. La conclusion fait le bilan et répond à la question posée ; elle peut finir par une ouverture.',
          'La même structure s’applique en français et en malagasy. Dans les deux cas, la correction de la langue compte : accords, conjugaison, orthographe ou graphie, ponctuation.',
        ],
        bullets: [
          'Introduction : accroche, contexte, problématique, annonce du plan.',
          'Développement : une idée par paragraphe, avec explication et exemple.',
          'Conclusion : bilan qui répond au sujet, puis ouverture facultative.',
          'Relire la copie en entier avant de la rendre.',
        ],
      },
      {
        title: 'Rédiger en malagasy ou en français',
        kind: 'pedagogique',
        paragraphs: [
          'Le choix de la langue appartient au candidat. Il faut choisir celle dans laquelle la rédaction est la plus sûre : un devoir simple mais correct vaut mieux qu’un devoir ambitieux mais fautif.',
          'En malagasy, éviter la traduction mot à mot depuis le français, qui donne des phrases lourdes. Construire directement les phrases dans la langue choisie et employer un vocabulaire précis.',
          'Dans les deux langues, rédiger l’introduction et la conclusion au brouillon : ce sont les parties les plus lues, et une introduction maladroite donne une mauvaise première impression.',
        ],
        bullets: [
          'Choisir la langue de rédaction et s’y tenir.',
          'Construire les phrases directement, sans calquer l’autre langue.',
          'Rédiger l’introduction et la conclusion au brouillon.',
        ],
      },
      {
        title: 'Gérer les 3 heures d’épreuve',
        kind: 'pedagogique',
        paragraphs: [
          'La durée officielle est de 3 heures. La répartition ci-dessous est une proposition pédagogique, à adapter à son rythme ; elle n’est pas une consigne officielle de correction.',
        ],
        bullets: [
          'Lecture du sujet et analyse : environ 10 à 15 minutes.',
          'Brouillon (idées, plan, exemples) et rédaction de l’introduction au brouillon : environ 20 à 25 minutes.',
          'Rédaction du devoir : l’essentiel du temps, environ 1 h 30 à 2 h.',
          'Relecture finale : environ 15 à 20 minutes, à ne pas supprimer.',
        ],
      },
      {
        title: 'Ce qui reste à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'L’annexe A (programme limitatif) ne donne pas de programme détaillé pour l’épreuve d’ordre général : elle porte sur l’organisation politique, administrative et judiciaire, l’organisation financière, l’économie politique, les mathématiques et la géographie économique. L’avis de concours se limite à l’intitulé de l’épreuve et à ses règles.',
          'Les types de sujets attendus (culture générale, sujet de société, question d’actualité) et les critères de correction ne sont pas précisés dans les documents fournis. Aucun sujet officiel passé n’est cité ici. L’entraînement doit rester sur des sujets d’ordre général, conformes à l’intitulé officiel.',
        ],
      },
    ],
    keyPoints: [
      'L’épreuve est une composition en malagasy ou en français sur un sujet d’Ordre Général.',
      'Durée officielle : 3 heures. Coefficient : 02. Note inférieure à 07/20 éliminatoire.',
      'Une composition comprend une introduction, un développement et une conclusion.',
      'L’introduction pose le sujet et annonce le plan ; chaque paragraphe développe une seule idée.',
      'On analyse le sujet et on prépare le plan au brouillon avant de rédiger.',
      'La relecture finale fait partie du temps de l’épreuve.',
    ],
    fiche: [
      'Épreuve : composition en malagasy ou en français, sujet d’Ordre Général. 3 h, coefficient 02.',
      'Introduction : accroche, contexte, problématique, annonce du plan.',
      'Développement : 2 ou 3 parties, une idée par paragraphe, avec explication et exemple.',
      'Conclusion : bilan qui répond au sujet, ouverture facultative.',
      'Répartition proposée sur 3 h : analyse 10–15 min, brouillon 20–25 min, rédaction 1 h 30–2 h, relecture 15–20 min.',
      'Langue : malagasy ou français, au choix ; rédiger directement dans la langue choisie.',
      'Relire : accords, conjugaison, orthographe, ponctuation.',
    ],
    recall: [
      {
        question: 'Quelle est la durée et le coefficient de l’épreuve d’ordre général ?',
        answer: '3 heures, coefficient 02, d’après l’avis de concours (article 8).',
      },
      {
        question: 'Dans quelle langue peut-on rédiger la composition d’ordre général ?',
        answer: 'En malagasy ou en français, au choix du candidat.',
      },
      {
        question: 'Quelles sont les trois grandes parties d’une composition ?',
        answer: 'L’introduction, le développement et la conclusion.',
      },
      {
        question: 'Que doit contenir l’introduction ?',
        answer: 'Une accroche, le contexte, la problématique et l’annonce du plan.',
      },
      {
        question: 'Que fait la conclusion ?',
        answer: 'Elle fait le bilan et répond clairement à la question posée. Elle peut finir par une ouverture.',
      },
      {
        question: 'Pourquoi analyser le sujet au brouillon ?',
        answer: 'Pour repérer les mots clés, cerner le sujet et éviter le hors-sujet.',
      },
    ],
    sources,
  },
]
