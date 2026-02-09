export type Character = {
  id: string;
  name: string;
  emoji: string;
  color: string;
};

export const characters: Character[] = [
  { id: 'sofi', name: 'Sofi', emoji: '🦊', color: '#FF4D6D' },
  { id: 'leo', name: 'Leo', emoji: '🦁', color: '#FFB703' },
  { id: 'maya', name: 'Maya', emoji: '🐼', color: '#8ECAE6' },
  { id: 'nico', name: 'Nico', emoji: '🐸', color: '#06D6A0' },
  { id: 'luna', name: 'Luna', emoji: '🐰', color: '#B517FF' },
  { id: 'tom', name: 'Tom', emoji: '🐵', color: '#FB8500' },
];
