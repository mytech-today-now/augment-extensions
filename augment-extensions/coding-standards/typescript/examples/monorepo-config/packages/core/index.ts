export type CoreLabel = {
  readonly value: string;
};

export function normalizeLabel(input: string): CoreLabel {
  return { value: input.trim().toLowerCase() };
}
