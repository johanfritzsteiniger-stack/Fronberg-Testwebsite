
import { Sport, NewsItem, Sponsor, Achievement } from './types';

export const CLUB_GREEN = 'bg-green-600';
export const CLUB_GREEN_TEXT = 'text-green-600';
export const CLUB_GREEN_HOVER = 'hover:bg-green-700';

export const SPORTS_DATA: Sport[] = [
  {
    id: 'fussball',
    name: 'Fußball',
    icon: '⚽',
    description: 'Tradition und Leidenschaft am Fronberg. Von den Bambinis bis zu den Alten Herren.',
    trainingTimes: ['Dienstag 18:30 - 20:30', 'Donnerstag 18:30 - 20:30'],
    trainer: 'Max Mustermann',
    contact: 'fussball@sv-fronberg.de',
    successes: ['Meister Kreisoberliga 2022', 'Aufstieg 2018'],
    imageUrl: 'https://picsum.photos/seed/fussball/800/600'
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    icon: '🏐',
    description: 'Dynamischer Teamsport für Jung und Alt. Wir spielen in der Regionalliga.',
    trainingTimes: ['Montag 19:00 - 21:00', 'Mittwoch 19:00 - 21:00'],
    trainer: 'Petra Schmidt',
    contact: 'volleyball@sv-fronberg.de',
    successes: ['Pokalsieger Bezirk 2023'],
    imageUrl: 'https://picsum.photos/seed/volleyball/800/600'
  },
  {
    id: 'tischtennis',
    name: 'Tischtennis',
    icon: '🏓',
    description: 'Schnelligkeit und Präzision an der Platte. Mehrere Teams im Ligabetrieb.',
    trainingTimes: ['Mittwoch 17:00 - 19:00', 'Freitag 17:00 - 19:00'],
    trainer: 'Thomas Müller',
    contact: 'tischtennis@sv-fronberg.de',
    successes: ['Vogtlandmeister 2021'],
    imageUrl: 'https://picsum.photos/seed/tischtennis/800/600'
  },
  {
    id: 'fitness',
    name: 'Fitness / Fit am Fronberg',
    icon: '💪',
    description: 'Ganzkörpertraining, Aerobic und Kraftsport für die allgemeine Fitness.',
    trainingTimes: ['Montag 18:00 - 19:30', 'Donnerstag 18:00 - 19:30'],
    trainer: 'Lisa Wagner',
    contact: 'fitness@sv-fronberg.de',
    successes: ['Größte Breitensportgruppe'],
    imageUrl: 'https://picsum.photos/seed/fitness/800/600'
  },
  {
    id: 'kindersport',
    name: 'Kindersport',
    icon: '🏃',
    description: 'Spielerische Bewegungsförderung für unsere kleinsten Mitglieder.',
    trainingTimes: ['Freitag 15:30 - 16:30'],
    trainer: 'Hanna Jung',
    contact: 'kindersport@sv-fronberg.de',
    successes: ['Zertifikat Kindersport-Exzellenz'],
    imageUrl: 'https://picsum.photos/seed/kids/800/600'
  }
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: '1',
    title: 'Heimsieg am Fronberg!',
    excerpt: 'Unsere 1. Mannschaft gewinnt das Derby souverän mit 3:1.',
    content: 'Vor gut gefüllter Kulisse konnte unsere Elf gestern wichtige drei Punkte einfahren...',
    date: '24.05.2024',
    category: 'Fußball',
    imageUrl: 'https://picsum.photos/seed/win/600/400'
  },
  {
    id: '2',
    title: 'Neues Flutlicht installiert',
    excerpt: 'Dank großzügiger Spenden erstrahlt unser Trainingsplatz nun in neuem Glanz.',
    content: 'Die Arbeiten am neuen Flutlichtsystem wurden letzte Woche erfolgreich abgeschlossen...',
    date: '18.05.2024',
    category: 'Verein',
    imageUrl: 'https://picsum.photos/seed/light/600/400'
  },
  {
    id: '3',
    title: 'Sommerfest 2024',
    excerpt: 'Merkt euch den Termin vor! Am 15. Juni feiern wir unser großes Vereinsfest.',
    content: 'Es erwartet euch ein buntes Programm für Groß und Klein, Musik und Verpflegung...',
    date: '12.05.2024',
    category: 'Event',
    imageUrl: 'https://picsum.photos/seed/party/600/400'
  }
];

export const SPONSORS_DATA: Sponsor[] = [
  { id: 's1', name: 'Sparkasse Vogtland', tier: 'Premium', logoUrl: 'https://picsum.photos/seed/sparkasse/200/100', websiteUrl: '#' },
  { id: 's2', name: 'Bauunternehmen Müller', tier: 'Premium', logoUrl: 'https://picsum.photos/seed/bau/200/100', websiteUrl: '#' },
  { id: 's3', name: 'Bäckerei Schmidt', tier: 'Gold', logoUrl: 'https://picsum.photos/seed/bake/200/100', websiteUrl: '#' },
  { id: 's4', name: 'Sportshop Weber', tier: 'Gold', logoUrl: 'https://picsum.photos/seed/sport/200/100', websiteUrl: '#' },
  { id: 's5', name: 'Autohaus Vogt', tier: 'Partner', logoUrl: 'https://picsum.photos/seed/car/200/100', websiteUrl: '#' },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  { year: '2022', title: 'Meisterschaft Kreisoberliga', description: 'Die 1. Fußballmannschaft sichert sich den Titel.' },
  { year: '2019', title: 'Neubau Vereinsheim', description: 'Einweihung des modernen Funktionsgebäudes.' },
  { year: '2010', title: '100-jähriges Jubiläum', description: 'Große Festwoche zum Vereinsjubiläum.' },
  { year: '1910', title: 'Gründung', description: 'Erste Gründungsversammlung im Gasthof Schreiersgrün.' }
];
