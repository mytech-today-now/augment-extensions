/** TypeScript 5.0+ compile-time examples. No runtime dependency is required. */

export type SearchOptions = {
  readonly query: string;
  readonly limit?: number;
};

export type Route = {
  method: "GET" | "POST";
  path: `/${string}`;
};

export const routes = {
  health: { method: "GET", path: "/health" },
  create: { method: "POST", path: "/items" },
} satisfies Record<string, Route>;

export function getProperty<ObjectType, Key extends keyof ObjectType>(
  object: ObjectType,
  key: Key,
): ObjectType[Key] {
  return object[key];
}

export function parseOverloaded(value: string): number;
export function parseOverloaded(value: number): string;
export function parseOverloaded(value: string | number): number | string {
  return typeof value === "string" ? value.length : String(value);
}

export type ElementOf<Value> =
  Value extends readonly (infer Element)[] ? Element : never;

export type SaveResult =
  | { kind: "saved"; id: string }
  | { kind: "rejected"; reason: "conflict" | "invalid" };

function assertNever(value: never): never {
  throw new Error("Unexpected state: " + String(value));
}

export function describeSave(result: SaveResult): string {
  switch (result.kind) {
    case "saved":
      return "Saved " + result.id;
    case "rejected":
      return "Rejected: " + result.reason;
    default:
      return assertNever(result);
  }
}

const validOptions: SearchOptions = { query: "types", limit: 5 };
void validOptions;

// @ts-expect-error limit is a number when present
const invalidOptions: SearchOptions = { query: "types", limit: "many" };
void invalidOptions;

// @ts-expect-error the route method must be a supported literal
const invalidRoute: Route = { method: "DELETE", path: "/items" };
void invalidRoute;
