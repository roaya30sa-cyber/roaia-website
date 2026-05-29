import type ar from "./dictionaries/ar";

type Primitive = string | number | boolean;

// Widen literal types (e.g. "رؤية" -> string, 5 -> number) and make arrays/objects mutable
type Widen<T> = T extends Primitive
  ? T extends string
    ? string
    : T extends number
      ? number
      : boolean
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { -readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ar>;
