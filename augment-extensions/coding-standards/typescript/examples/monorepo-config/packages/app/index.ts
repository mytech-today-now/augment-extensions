export type AppSettings = {
  readonly pageSize: number;
};

export function defaultSettings(): AppSettings {
  return { pageSize: 25 };
}
