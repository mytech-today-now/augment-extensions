declare module 'cross-spawn' {
  const crossSpawn: typeof import('child_process').spawn & {
    sync: typeof import('child_process').spawnSync;
  };

  export = crossSpawn;
}
