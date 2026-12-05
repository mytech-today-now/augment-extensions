/** Runtime validation example using only standard JavaScript operations. */

export type Message = {
  kind: "message";
  text: string;
  sentAt?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseMessage(value: unknown): Message {
  if (!isRecord(value)) {
    throw new TypeError("Expected an object");
  }

  if (value.kind !== "message" || typeof value.text !== "string") {
    throw new TypeError("Expected a message with text");
  }

  if (value.sentAt !== undefined && typeof value.sentAt !== "string") {
    throw new TypeError("sentAt must be a string when present");
  }

  return {
    kind: "message",
    text: value.text,
    ...(typeof value.sentAt === "string" ? { sentAt: value.sentAt } : {}),
  };
}

export function parseMessageJson(json: string): Message {
  const value: unknown = JSON.parse(json);
  return parseMessage(value);
}
