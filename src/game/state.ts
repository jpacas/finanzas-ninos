export type TreeStage = 0 | 1 | 2 | 3; // seed, sprout, small, fruit

export type GameState = {
  day: number;
  coins: number;
  plantedAtDay: number | null;
  treeStage: TreeStage;
  lastSessionAt: string;
};

const KEY = 'finanzasNinos.gameState.v1';

export function loadGameState(): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      return { day: 1, coins: 0, plantedAtDay: null, treeStage: 0, lastSessionAt: new Date().toISOString() };
    }
    const s = JSON.parse(raw) as Partial<GameState>;
    return {
      day: Number(s.day || 1),
      coins: Number(s.coins || 0),
      plantedAtDay: s.plantedAtDay === null || s.plantedAtDay === undefined ? null : Number(s.plantedAtDay),
      treeStage: (s.treeStage as any) ?? 0,
      lastSessionAt: String(s.lastSessionAt || new Date().toISOString()),
    };
  } catch {
    return { day: 1, coins: 0, plantedAtDay: null, treeStage: 0, lastSessionAt: new Date().toISOString() };
  }
}

export function saveGameState(state: GameState) {
  state.lastSessionAt = new Date().toISOString();
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function advanceDay(state: GameState) {
  state.day += 1;

  if (state.plantedAtDay !== null) {
    const age = state.day - state.plantedAtDay;
    // 0 seed -> 1 sprout -> 2 small -> 3 fruit
    if (age >= 3) state.treeStage = 3;
    else if (age >= 2) state.treeStage = 2;
    else if (age >= 1) state.treeStage = 1;
  }
}

export function plantSeed(state: GameState) {
  if (state.plantedAtDay !== null) return;
  state.plantedAtDay = state.day;
  state.treeStage = 0;
}

export function harvestFruit(state: GameState) {
  if (state.treeStage !== 3) return 0;
  // predictable return
  const reward = 14;
  state.coins += reward;
  // reset tree to allow replay
  state.plantedAtDay = null;
  state.treeStage = 0;
  return reward;
}
