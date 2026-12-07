import type { I18n } from '@/i18n'

export type Hobby = {
  name: I18n<string>
  description: I18n<string>
}

export const hobbies: Hobby[] = [
  {
    name: { en: 'Volleyball', fr: 'Volley' },
    description: {
      en: 'A year with the ENSTA volleyball team.',
      fr: "Un an dans l'équipe de volley de l'ENSTA.",
    },
  },
  {
    name: { en: 'Football', fr: 'Foot' },
    description: {
      en: 'Matches with friends, and following the game.',
      fr: 'Des matchs entre amis, et je suis le foot de près.',
    },
  },
  {
    name: { en: 'Babyfoot', fr: 'Baby-foot' },
    description: {
      en: 'Played seriously, as it should be on a campus.',
      fr: 'Joué sérieusement, comme il se doit sur un campus.',
    },
  },
  {
    name: { en: 'Chess', fr: 'Échecs' },
    description: {
      en: 'Mostly quick games online.',
      fr: 'Surtout des parties rapides en ligne.',
    },
  },
  {
    name: { en: 'Cycling', fr: 'Vélo' },
    description: {
      en: 'Long rides to clear my head.',
      fr: 'De longues sorties pour me vider la tête.',
    },
  },
  {
    name: { en: 'Reading', fr: 'Lecture' },
    description: {
      en: 'Novels and literature, science fiction, and also technical books and papers.',
      fr: 'Des romans et de la littérature, de la science-fiction, et aussi des livres techniques et des articles.',
    },
  },
  {
    name: { en: 'Travel', fr: 'Voyages' },
    description: {
      en: 'Visiting the places I have not been to yet.',
      fr: "Visiter les endroits où je ne suis pas encore allé.",
    },
  },
]
