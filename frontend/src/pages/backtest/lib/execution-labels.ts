import type { BacktestExecution } from '../api/backtest-api';

export const executionReasons: Record<BacktestExecution['reason'], string> = {
  entry: 'Вход',
  'add-on': 'Добор',
  'reversal-exit': 'Выход при развороте',
  'reversal-entry': 'Вход при развороте',
  gap: 'Гэп',
  stop: 'Стоп',
};

export const executionDirections: Record<BacktestExecution['direction'], string> = {
  buy: 'Покупка',
  sell: 'Продажа',
};
