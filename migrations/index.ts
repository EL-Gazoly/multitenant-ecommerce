import * as migration_20261218_140402_initial from './20261218_140402_initial';

export const migrations = [
  {
    up: migration_20261218_140402_initial.up,
    down: migration_20261218_140402_initial.down,
    name: '20261218_140402_initial'
  },
];
