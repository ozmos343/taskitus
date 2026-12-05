// The prim model: layer-0 animation primitives, strategies as programs
// over scene units, and the evaluators that turn a strategy + time into
// styles. The playground defines this model; the backend pipeline
// implements what it defines.
//
// Design rules carried from the prim spec work:
// - Every prim applies at every granularity (char / word / line / block).
//   A "strong suit" is where a prim reads best, never where it is locked.
// - Rotation stores a pivot point. Pivot inside the element = ordinary
//   rotation; pivot outside it = a swing that slams into place. Same prim.
// - Kerning is pair-specific spacing and resolves to per-character spacing
//   adjustments inside whatever scope the move targets.
// - Create/spawn is not a prim: it is a directive that adds a new unit
//   to the scene. A unit may be text or graphics (SVG, formula shapes) —
//   anything the DOM can manipulate — and prims apply to it by address
//   exactly as they apply to lyric words.
// - Every unit is addressable (by position or identifier), units can be
//   grouped under identifiers, and moves can be linked so one starts
//   when another lands.

export type Granularity = "char" | "word" | "line" | "block";

export type PrimId =
  | "position"
  | "scale"
  | "rotation"
  | "opacity"
  | "color"
  | "blur"
  | "tracking"
  | "kerning"
  | "skew"
  | "content";

export type EasingId =
  | "linear"
  | "easeIn"
  | "easeOut"
  | "easeInOut"
  | "backOut"
  | "snap";

// ---------------------------------------------------------------------------
// Rational numbers. A spec value is a plain number or an exact rational
// { num, den }: the DSL's literals are rational (1/3 is exact, not
// 0.333...), the compiled JSON carries the rational, and the renderer
// converts with numVal. `as` records the display form the value was
// written in — a percentage (50%, stored as the value 1/2 with
// as: "percent") vs a bare fraction (1/2) — so the DSL serializer can
// write the value back in the form it was written in. A plain number
// is a decimal as written.
// ---------------------------------------------------------------------------

export interface Rational {
  num: number; // numerator (integer; carries the sign)
  den: number; // denominator (positive integer)
  as?: "fraction" | "percent";
}

export type NumValue = number | Rational;

export function isRational(v: unknown): v is Rational {
  return (
    typeof v === "object" &&
    v !== null &&
    typeof (v as Rational).num === "number" &&
    typeof (v as Rational).den === "number"
  );
}

/** The decimal value of a spec number — the renderer's conversion. */
export function numVal(
  v: NumValue | string | boolean | undefined | null,
  fallback = 0,
): number {
  if (typeof v === "number") return Number.isFinite(v) ? v : fallback;
  if (isRational(v)) return v.den !== 0 ? v.num / v.den : fallback;
  return fallback;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

/** A rational in lowest terms, denominator positive. */
export function makeRational(
  num: number,
  den: number,
  as?: "fraction" | "percent",
): Rational {
  let n = Math.round(num);
  let d = Math.round(den);
  if (d === 0) d = 1;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcdInt(n, d);
  const r: Rational = { num: n / g, den: d / g };
  if (as) r.as = as;
  return r;
}

function rationalOf(v: NumValue): Rational {
  if (isRational(v)) return v;
  // A plain number: read its shortest decimal spelling as the exact
  // rational (0.3 -> 3/10), so authored values add exactly.
  const m = /^([+-]?)(\d+)?(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(String(v));
  if (!m) return { num: 0, den: 1 };
  const sign = m[1] === "-" ? -1 : 1;
  const digits = ((m[2] ?? "") + (m[3] ?? "")).replace(/^0+(?=\d)/, "") || "0";
  let n = sign * Number(digits);
  let d = Math.pow(10, (m[3] ?? "").length);
  const exp = m[4] ? parseInt(m[4], 10) : 0;
  if (exp > 0) n *= Math.pow(10, exp);
  else if (exp < 0) d *= Math.pow(10, -exp);
  return makeRational(n, d);
}

/** Exact addition: a sum involving a rational stays rational. */
export function addNumValues(a: NumValue, b: NumValue): NumValue {
  if (typeof a === "number" && typeof b === "number") return a + b;
  const ra = rationalOf(a);
  const rb = rationalOf(b);
  return makeRational(
    ra.num * rb.den + rb.num * ra.den,
    ra.den * rb.den,
    ra.as ?? rb.as,
  );
}

function fmtPlainNum(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const r = Math.round(n * 10000) / 10000;
  return Object.is(r, -0) ? "0" : String(r);
}

/** The display form of a spec number: a rational writes back in the
 *  form it was written in (1/2, 50%); a plain number writes as a
 *  plain decimal. */
export function fmtNumValue(v: NumValue): string {
  if (typeof v === "number") return fmtPlainNum(v);
  if (v.as === "percent") return `${fmtPlainNum((v.num * 100) / v.den)}%`;
  if (v.den === 1) return String(v.num);
  return `${v.num}/${v.den}`;
}

export type ParamValue = string | number | boolean | Rational;

export interface Move {
  id: string;
  prim: PrimId;
  granularity: Granularity;
  start: NumValue; // seconds from strategy start (a link can override this)
  duration: NumValue; // seconds (the fixed-mode length; the fallback when a unit has no sung timing)
  // How the duration is read against a unit that has a real sung
  // timing (a song word/line in a playbook): "stretch" runs the move
  // across the unit's own sung duration, starting when the unit is
  // sung; "fixed" runs it for `duration` seconds from the unit's sung
  // start. Absent = "stretch" — prims on song-text units default to
  // relative durations; fixed is the explicit choice (a fly-in's 0.3s
  // entry snap, say, after which the end state holds until the unit's
  // sung end). Units without timings (strategy mode, spawned units)
  // always use the fixed window + stagger spread.
  durationMode?: "fixed" | "stretch";
  stagger: NumValue; // 0–1: starts spread across this fraction of the move window
  easing: EasingId;
  enabled: boolean;
  params: Record<string, ParamValue>;
  // Optional address: restrict this prim to one addressed unit (or a
  // named group) instead of the whole granularity scope.
  target?: Target;
}

// Addressing: every unit of text is addressable by position — one word,
// one line, one char inside one word — by identifier (a spawned unit,
// via its directive), or by group identifier.
export type Target =
  | { kind: "all" }
  | { kind: "word"; index: number }
  | { kind: "line"; index: number }
  | { kind: "lineWord"; line: number; word: number }
  | { kind: "char"; word: number; char: number }
  | { kind: "spawn"; directive: string }
  | { kind: "group"; group: string };

// A spawn directive adds a new unit to the scene. A unit does not have
// to be textual: it can be a word, an SVG graphic, or a shape generated
// from a formula (regular polygon / star by side count). The only
// requirement on a unit is that the DOM can manipulate it — and prims
// manipulate units of every kind the same way. Duration is the emission
// window (how long the unit takes to fully spawn in); lifetime is how
// long it exists before it is removed from the scene. An anchor ties
// the unit's position to a stage word (index into the stage's words)
// plus a pixel offset.
export interface SpawnDirective {
  id: string;
  kind: "spawn";
  unit: "text" | "svg" | "shape";
  text: string; // text units: the word(s) shown
  svg: string; // svg units: the SVG markup
  shape: "circle" | "rect" | "polygon" | "star" | "ring"; // shape units
  sides: number; // polygon: side count; star: point count
  x: NumValue; // % of stage (unanchored position)
  y: NumValue; // % of stage
  size: NumValue; // × stage type size
  color: string;
  start: NumValue; // seconds from strategy start
  duration: NumValue; // emission window, seconds
  lifetime: NumValue; // seconds the unit exists, from its start
  easing: EasingId;
  anchorWord?: number; // stage word index; undefined = free position
  anchorDx?: NumValue; // px offset from the anchor word's center
  anchorDy?: NumValue;
}

// A link derives one move's start from another move's end: "the fade
// starts when the fly-in lands." Effective start = source move's
// effective start + its duration + offset.
export interface PrimLink {
  id: string;
  from: string; // move id ("" on a condition link)
  to: string; // move id, or a directive id when the action is a create
  offset: NumValue; // seconds, may be negative (overlap)
  // A condition link instead fires its `to` move/directive the moment
  // a condition on a unit's property becomes true — once per crossing,
  // never continuously while it stays true. When present, `from` is
  // unused and the renderer (not resolveStarts) decides the start.
  condition?: LinkCondition;
}

// The trigger of a condition link: a property of one addressed unit,
// compared against a threshold. `visible` is boolean — its ops are
// "is" / "is-not" and `value` is unused.
export type LinkAttr = "opacity" | "x" | "y" | "scale" | "rotation" | "visible";
export type LinkOp = "==" | "!=" | "<" | "<=" | ">" | ">=" | "is" | "is-not";
export interface LinkCondition {
  unit: Target;
  attr: LinkAttr;
  op: LinkOp;
  value: NumValue;
}

// The DSL spelling of an addressed unit (group/spawn names are the
// model's ids here; the DSL serializer resolves them to names).
export function unitText(t: Target): string {
  switch (t.kind) {
    case "all":
      return "block";
    case "word":
      return `word[${t.index + 1}]`;
    case "line":
      return `line[${t.index + 1}]`;
    case "lineWord":
      return `line[${t.line + 1}].word[${t.word + 1}]`;
    case "char":
      return `char ${t.char + 1} of word[${t.word + 1}]`;
    case "spawn":
      return `spawned[${t.directive}]`;
    case "group":
      return `group[${t.group}]`;
  }
}

// The DSL spelling of a condition: `word[3].opacity >= 0.5`,
// `word[3] is visible`.
export function conditionText(c: LinkCondition): string {
  if (c.attr === "visible")
    return `${unitText(c.unit)} is ${c.op === "is-not" ? "not " : ""}visible`;
  const attr = c.attr === "x" ? "position.x" : c.attr === "y" ? "position.y" : c.attr;
  return `${unitText(c.unit)}.${attr} ${c.op} ${fmtNumValue(c.value)}`;
}

// A named group of stage lines — a phrase, the hook, a call-and-response
// pair — that prims and strategies target by identifier.
export interface TextGroup {
  id: string;
  name: string;
  kind: "phrase" | "hook" | "call-response" | "custom";
  lines: number[]; // stage line indices
}

// A strategy is a small program over the scene's units: prim moves
// (each optionally addressed to a unit or group), spawn directives that
// add units, links that chain move timings, and named groups. This JSON
// is the early form of the DSL — the playground defines the model and
// the backend pipeline implements what it defines.
export interface StrategySpec {
  version: 2;
  moves: Move[];
  directives: SpawnDirective[];
  links: PrimLink[];
  groups: TextGroup[];
}

export const GRANULARITIES: { id: Granularity; label: string }[] = [
  { id: "char", label: "char" },
  { id: "word", label: "word" },
  { id: "line", label: "line" },
  { id: "block", label: "block" },
];

export const EASINGS: { id: EasingId; label: string }[] = [
  { id: "linear", label: "linear" },
  { id: "easeIn", label: "ease-in" },
  { id: "easeOut", label: "ease-out" },
  { id: "easeInOut", label: "ease-in-out" },
  { id: "backOut", label: "back-out (overshoot)" },
  { id: "snap", label: "snap" },
];

export function ease(id: EasingId, p: number): number {
  const t = Math.min(1, Math.max(0, p));
  switch (id) {
    case "linear":
      return t;
    case "easeIn":
      return t * t * t;
    case "easeOut":
      return 1 - Math.pow(1 - t, 3);
    case "easeInOut":
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    case "backOut": {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }
    case "snap":
      return 1 - Math.pow(1 - t, 6);
  }
}

export interface ParamField {
  key: string;
  label: string;
  kind: "number" | "color" | "text" | "select";
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string; label: string }[];
  hint?: string;
  /** Advanced-only: hidden from the move card in simple mode, where
   * only the settings an end user is most likely to change show. The
   * value itself is untouched — simple mode hides controls, it never
   * strips data. */
  advanced?: boolean;
}

export interface PrimDef {
  id: PrimId;
  name: string;
  blurb: string;
  strongSuit: string;
  defaultGranularity: Granularity;
  defaultParams: Record<string, ParamValue>;
  fields: ParamField[];
}

const num = (
  key: string,
  label: string,
  min: number,
  max: number,
  step = 1,
  hint?: string,
): ParamField => ({ key, label, kind: "number", min, max, step, hint });

export const PRIMS: PrimDef[] = [
  {
    id: "position",
    name: "position",
    blurb: "Move the target in x/y, in pixels.",
    strongSuit: "any level; drops and rises read at word or line",
    defaultGranularity: "word",
    defaultParams: { x0: 0, y0: 28, x1: 0, y1: 0 },
    fields: [
      num("x0", "x from", -600, 600),
      num("y0", "y from", -600, 600),
      num("x1", "x to", -600, 600),
      num("y1", "y to", -600, 600),
    ],
  },
  {
    id: "scale",
    name: "scale",
    blurb: "Uniform scale, or x/y separately for squash and stretch.",
    strongSuit: "word for pops; block for a whole-line swell",
    defaultGranularity: "word",
    defaultParams: { sx0: 0.6, sy0: 0.6, sx1: 1, sy1: 1 },
    fields: [
      num("sx0", "scale-x from", 0, 4, 0.05),
      num("sy0", "scale-y from", 0, 4, 0.05),
      num("sx1", "scale-x to", 0, 4, 0.05),
      num("sy1", "scale-y to", 0, 4, 0.05),
    ],
  },
  {
    id: "rotation",
    name: "rotation",
    blurb:
      "Rotate around a stored pivot point, in % of the target's own box. Pivot inside = spin; pivot outside (values beyond 0–100) = swing / slam.",
    strongSuit: "word or line — needs width to read; external pivot for slams",
    defaultGranularity: "word",
    defaultParams: { a0: -24, a1: 0, pivotX: 50, pivotY: 50 },
    fields: [
      num("a0", "angle from (deg)", -720, 720),
      num("a1", "angle to (deg)", -720, 720),
      { ...num("pivotX", "pivot x %", -300, 400, 1, "50 = center; <0 or >100 = outside"), advanced: true },
      { ...num("pivotY", "pivot y %", -300, 400, 1, "e.g. 170 = below the word — a slam"), advanced: true },
    ],
  },
  {
    id: "opacity",
    name: "opacity",
    blurb: "Fade the target between two opacity values.",
    strongSuit: "the cleanest prim at every level — char, word, line, block",
    defaultGranularity: "char",
    defaultParams: { o0: 0, o1: 1 },
    fields: [
      num("o0", "opacity from", 0, 1, 0.05),
      num("o1", "opacity to", 0, 1, 0.05),
    ],
  },
  {
    id: "color",
    name: "color",
    blurb: "Blend the target's color between two values.",
    strongSuit: "line or block for washes; char for a traveling highlight",
    defaultGranularity: "line",
    defaultParams: { c0: "#22d3ee", c1: "#e8e9ea" },
    fields: [
      { key: "c0", label: "color from", kind: "color" },
      { key: "c1", label: "color to", kind: "color" },
    ],
  },
  {
    id: "blur",
    name: "blur",
    blurb: "Gaussian blur radius in pixels — focus pulls and smears.",
    strongSuit: "line or block; per-char blur gets expensive fast",
    defaultGranularity: "line",
    defaultParams: { b0: 12, b1: 0 },
    fields: [num("b0", "blur from (px)", 0, 60, 0.5), num("b1", "blur to (px)", 0, 60, 0.5)],
  },
  {
    id: "tracking",
    name: "tracking",
    blurb:
      "Letter-spacing, uniform across the run: letters spreading apart or closing up.",
    strongSuit: "per-word — a whole line at wide tracking blows out thousands of px wide",
    defaultGranularity: "word",
    defaultParams: { t0: 0, t1: 14 },
    fields: [
      num("t0", "tracking from (px)", -20, 120, 0.5),
      num("t1", "tracking to (px)", -20, 120, 0.5),
    ],
  },
  {
    id: "kerning",
    name: "kerning",
    blurb:
      "Pair-specific spacing: adjust the gap after the first letter of a pair wherever it occurs inside the target scope.",
    strongSuit: "character level — nearly invisible at whole-word level at speed",
    defaultGranularity: "char",
    defaultParams: { pair: "av", k0: 0, k1: -7 },
    fields: [
      { key: "pair", label: "letter pair", kind: "text", hint: "two letters, e.g. av", advanced: true },
      num("k0", "gap from (px)", -40, 40, 0.5),
      num("k1", "gap to (px)", -40, 40, 0.5),
    ],
  },
  {
    id: "skew",
    name: "skew",
    blurb: "Shear the target on x and/or y, in degrees.",
    strongSuit: "character level — hard to detect at whole-word level; pairs well layered under a word-level move",
    defaultGranularity: "char",
    defaultParams: { kx0: 0, ky0: 0, kx1: -16, ky1: 0 },
    fields: [
      num("kx0", "skew-x from (deg)", -80, 80),
      num("ky0", "skew-y from (deg)", -80, 80),
      num("kx1", "skew-x to (deg)", -80, 80),
      num("ky1", "skew-y to (deg)", -80, 80),
    ],
  },
  {
    id: "content",
    name: "content",
    blurb:
      "Change what the target says partway through: case flips, a replacement string, a find/replace, or a regex replacement. With diff morph on, the old text is diffed against the new and only the characters that changed animate — everything else stays put.",
    strongSuit: "line or word — the uppercase flip reads as a punch",
    defaultGranularity: "line",
    defaultParams: {
      mode: "upper",
      swapText: "SIGNAL",
      find: "signal",
      pattern: "sign(al)",
      flags: "g",
      swapAt: 0.5,
      diff: "off",
    },
    fields: [
      {
        key: "mode",
        label: "mode",
        kind: "select",
        options: [
          { value: "upper", label: "→ UPPERCASE" },
          { value: "lower", label: "→ lowercase" },
          { value: "swap", label: "replace whole text" },
          { value: "replace", label: "find / replace (string)" },
          { value: "regex", label: "regex replace" },
        ],
      },
      { key: "swapText", label: "replacement text (swap / replace / regex $1…)", kind: "text" },
      { key: "find", label: "find (string mode)", kind: "text", advanced: true },
      { key: "pattern", label: "regex pattern", kind: "text", advanced: true },
      { key: "flags", label: "regex flags", kind: "text", hint: "e.g. g, gi", advanced: true },
      { ...num("swapAt", "swap at (0–1 of move)", 0, 1, 0.05), advanced: true },
      {
        key: "diff",
        label: "diff morph — only changed chars move",
        kind: "select",
        advanced: true,
        options: [
          { value: "off", label: "off" },
          { value: "on", label: "on" },
        ],
      },
    ],
  },
];

export const PRIM_BY_ID: Record<PrimId, PrimDef> = Object.fromEntries(
  PRIMS.map((p) => [p.id, p]),
) as Record<PrimId, PrimDef>;

let moveCounter = 0;
export function newMove(prim: PrimId, start = 0): Move {
  const def = PRIM_BY_ID[prim];
  moveCounter += 1;
  return {
    id: `m${Date.now().toString(36)}-${moveCounter}`,
    prim,
    granularity: def.defaultGranularity,
    start,
    duration: 0.9,
    stagger: def.defaultGranularity === "char" ? 0.5 : 0.35,
    easing: "easeOut",
    enabled: true,
    params: { ...def.defaultParams },
  };
}

let directiveCounter = 0;
export function newDirective(start = 0): SpawnDirective {
  directiveCounter += 1;
  return {
    id: `d${Date.now().toString(36)}-${directiveCounter}`,
    kind: "spawn",
    unit: "text",
    text: "SIGNAL",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="currentColor"/></svg>',
    shape: "star",
    sides: 5,
    x: 50,
    y: 78,
    size: 0.5,
    color: "#22d3ee",
    start,
    duration: 0.6,
    lifetime: 3,
    easing: "backOut",
  };
}

let miscCounter = 0;
export function newLink(from: string, to: string): PrimLink {
  miscCounter += 1;
  return { id: `lnk${Date.now().toString(36)}-${miscCounter}`, from, to, offset: 0 };
}

export function newGroup(lines: number[]): TextGroup {
  miscCounter += 1;
  return {
    id: `g${Date.now().toString(36)}-${miscCounter}`,
    name: "group",
    kind: "custom",
    lines,
  };
}

export function emptySpec(): StrategySpec {
  return { version: 2, moves: [], directives: [], links: [], groups: [] };
}

// Effective start of every move after links resolve: a linked move starts
// at its source's effective end + the link offset. Unlinked moves keep
// their authored start. Chains resolve over repeated passes; a cycle
// just stops improving.
export function resolveStarts(spec: StrategySpec): Map<string, number> {
  const starts = new Map<string, number>();
  for (const m of spec.moves) starts.set(m.id, numVal(m.start));
  const byId = new Map(spec.moves.map((m) => [m.id, m]));
  for (let pass = 0; pass <= spec.links.length; pass++) {
    for (const link of spec.links) {
      // Condition links have no static start to resolve — the stage
      // renderer fires them when the condition becomes true.
      if (link.condition) continue;
      const from = byId.get(link.from);
      const to = byId.get(link.to);
      if (!from || !to) continue;
      starts.set(
        link.to,
        (starts.get(link.from) ?? numVal(from.start)) +
          numVal(from.duration) +
          numVal(link.offset),
      );
    }
  }
  return starts;
}

// Upgrade a spec saved in an older shape to the current model:
// - v1 specs have no directives/links/groups arrays.
// - v1 spawn *moves* become spawn *directives*; their sub-prims become
//   ordinary moves addressed to the spawned unit, re-timed onto the
//   strategy clock (spawn start + sub-prim offset).
export function normalizeSpec(raw: unknown): StrategySpec {
  const spec = (raw ?? {}) as {
    moves?: unknown[];
    directives?: SpawnDirective[];
    links?: PrimLink[];
    groups?: TextGroup[];
  };
  const moves: Move[] = [];
  const directives: SpawnDirective[] = [...(spec.directives ?? [])];
  const rawMoves = (spec.moves ?? []) as Array<Record<string, unknown>>;
  for (const rm of rawMoves) {
    if (rm.prim === "spawn") {
      const params = (rm.params ?? {}) as Record<string, ParamValue>;
      const d: SpawnDirective = {
        id: String(rm.id),
        kind: "spawn",
        unit: "text",
        text: typeof params.text === "string" ? params.text : "",
        svg: "",
        shape: "star",
        sides: 5,
        x: typeof params.x === "number" ? params.x : 50,
        y: typeof params.y === "number" ? params.y : 78,
        size: typeof params.size === "number" ? params.size : 0.5,
        color: typeof params.color === "string" ? params.color : "#22d3ee",
        start: typeof rm.start === "number" ? rm.start : 0,
        duration: typeof rm.duration === "number" ? rm.duration : 0.6,
        lifetime: typeof rm.lifetime === "number" ? rm.lifetime : 3,
        easing: (rm.easing as EasingId) ?? "easeOut",
      };
      directives.push(d);
      const subs = (rm.subMoves ?? []) as Array<Record<string, unknown>>;
      for (const sub of subs) {
        moves.push({
          id: String(sub.id),
          prim: sub.prim as PrimId,
          granularity: "word",
          start:
            numVal(d.start) + (typeof sub.start === "number" ? sub.start : 0),
          duration: typeof sub.duration === "number" ? sub.duration : 1,
          stagger: 0,
          easing: (sub.easing as EasingId) ?? "easeInOut",
          enabled: true,
          params: (sub.params ?? {}) as Record<string, ParamValue>,
          target: { kind: "spawn", directive: d.id },
        });
      }
      continue;
    }
    moves.push(rm as unknown as Move);
  }
  return {
    version: 2,
    moves,
    directives,
    links: spec.links ?? [],
    groups: spec.groups ?? [],
  };
}

export function lerp(a: number, b: number, e: number): number {
  return a + (b - a) * e;
}

export function numParam(move: Move, key: string, fallback: number): number {
  return numVal(move.params[key], fallback);
}

export function strParam(move: Move, key: string, fallback: string): string {
  const v = move.params[key];
  return typeof v === "string" ? v : fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) return [232, 233, 234];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function lerpColor(a: string, b: string, e: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const r = Math.round(lerp(ca[0], cb[0], e));
  const g = Math.round(lerp(ca[1], cb[1], e));
  const bl = Math.round(lerp(ca[2], cb[2], e));
  return `rgb(${r}, ${g}, ${bl})`;
}

// ---------------------------------------------------------------------------
// Starter presets — built from the explorer's findings on demo_song. These
// are starting points to pull apart, not finished strategies.
// ---------------------------------------------------------------------------

function presetMove(
  prim: PrimId,
  granularity: Granularity,
  start: number,
  duration: number,
  stagger: number,
  easing: EasingId,
  params: Record<string, ParamValue>,
  extra?: Partial<Move>,
): Move {
  moveCounter += 1;
  return {
    id: `preset-${moveCounter}`,
    prim,
    granularity,
    start,
    duration,
    stagger,
    easing,
    enabled: true,
    params: { ...PRIM_BY_ID[prim].defaultParams, ...params },
    ...extra,
  };
}

export interface Preset {
  name: string;
  note: string;
  spec: StrategySpec;
}

export interface Preset {
  name: string;
  note: string;
  spec: StrategySpec;
}

const v2 = (
  moves: Move[],
  extra?: Partial<StrategySpec>,
): StrategySpec => ({
  version: 2,
  moves,
  directives: [],
  links: [],
  groups: [],
  ...extra,
});

// The condition-link demo's moves are built outside the array so the
// link can reference their generated ids directly.
const coupledFade = presetMove(
  "opacity",
  "word",
  0,
  2.4,
  0,
  "linear",
  { o0: 0, o1: 1 },
  { target: { kind: "word", index: 0 } },
);
const coupledRotate = presetMove(
  "rotation",
  "word",
  0,
  1.6,
  0,
  "easeOut",
  { a0: -32, a1: 0, pivotX: 50, pivotY: 50 },
  { target: { kind: "word", index: 0 } },
);

export const PRESETS: Preset[] = [
  {
    name: "Letter Cascade",
    note: "Chars rise and fade in one by one — the most legible grouping the explorer found.",
    spec: v2([
      presetMove("position", "char", 0, 0.7, 0.6, "easeOut", { x0: 0, y0: 26, x1: 0, y1: 0 }),
      presetMove("opacity", "char", 0, 0.7, 0.6, "easeOut", { o0: 0, o1: 1 }),
    ]),
  },
  {
    name: "Tracking Bloom",
    note: "Words open up as their letters spread — tracking's strong suit is per-word.",
    spec: v2([
      presetMove("tracking", "word", 0.2, 1.4, 0.5, "easeInOut", { t0: 0, t1: 13 }),
      presetMove("opacity", "word", 0, 0.8, 0.5, "easeOut", { o0: 0.15, o1: 1 }),
    ]),
  },
  {
    name: "The Slam",
    note: "Words swing down around a pivot below the text and land — rotation with an external pivot.",
    spec: v2([
      presetMove("rotation", "word", 0, 0.65, 0.55, "backOut", {
        a0: -68,
        a1: 0,
        pivotX: 50,
        pivotY: 175,
      }),
      presetMove("opacity", "word", 0, 0.4, 0.55, "linear", { o0: 0, o1: 1 }),
    ]),
  },
  {
    name: "Content Punch",
    note: "The line flips to uppercase halfway through, with a scale pop — a jolt, not a morph. The pop is linked to the flip: it starts when the flip lands.",
    spec: v2(
      [
        presetMove("content", "line", 0.9, 0.5, 0.35, "linear", { mode: "upper", swapAt: 0.4 }),
        presetMove("scale", "line", 0.9, 0.45, 0.35, "backOut", {
          sx0: 1,
          sy0: 1,
          sx1: 1.07,
          sy1: 1.07,
        }),
      ],
      {
        links: [
          {
            id: "preset-link-punch",
            from: "preset-7",
            to: "preset-8",
            offset: -0.45,
          },
        ],
      },
    ),
  },
  {
    name: "Layered Skew",
    note: "Granularity layering: char-level skew running under a simultaneous word-level rise.",
    spec: v2([
      presetMove("skew", "char", 0, 1.1, 0.5, "easeInOut", { kx0: 0, ky0: 0, kx1: -15, ky1: 0 }),
      presetMove("position", "word", 0, 0.9, 0.4, "easeOut", { x0: 0, y0: 20, x1: 0, y1: 0 }),
      presetMove("opacity", "word", 0, 0.9, 0.4, "easeOut", { o0: 0, o1: 1 }),
    ]),
  },
  {
    name: "Kitchen Sink",
    note: "Blur focus-pull, color settle, char skew, word tracking — plus a spawn directive: a word that rises and fades inside its lifetime, animated by prims addressed to it.",
    spec: v2(
      [
        presetMove("blur", "line", 0, 1.2, 0.3, "easeOut", { b0: 14, b1: 0 }),
        presetMove("color", "line", 0, 1.6, 0.3, "easeInOut", { c0: "#22d3ee", c1: "#e8e9ea" }),
        presetMove("skew", "char", 0.3, 1.2, 0.5, "easeInOut", { kx0: 0, ky0: 0, kx1: -10, ky1: 0 }),
        presetMove("tracking", "word", 0.5, 1.4, 0.45, "easeInOut", { t0: 0, t1: 7 }),
        presetMove(
          "position",
          "word",
          1.5,
          2.8,
          0,
          "easeOut",
          { x0: 0, y0: 10, x1: 0, y1: -26 },
          { target: { kind: "spawn", directive: "preset-spawn-1" } },
        ),
        presetMove(
          "opacity",
          "word",
          3.7,
          0.9,
          0,
          "easeIn",
          { o0: 1, o1: 0 },
          { target: { kind: "spawn", directive: "preset-spawn-1" } },
        ),
      ],
      {
        directives: [
          {
            id: "preset-spawn-1",
            kind: "spawn",
            unit: "text",
            text: "SIGNAL ↑",
            svg: "",
            shape: "star",
            sides: 5,
            x: 50,
            y: 80,
            size: 0.45,
            color: "#f5b83d",
            start: 1.5,
            duration: 0.6,
            lifetime: 3.2,
            easing: "backOut",
          },
        ],
      },
    ),
  },
  {
    name: "Word Fly-In",
    note: "The fly-in video, as settings: each word flies in at its own sung moment — a fixed 0.3s entry (rise + settle + fade), then the word holds at rest until its sung end. The timings do the one-word-at-a-time pacing; there is no stagger to set.",
    spec: v2([
      presetMove("position", "word", 0, 0.3, 0, "easeOut", { x0: 0, y0: 110, x1: 0, y1: 0 }, { durationMode: "fixed" }),
      presetMove("scale", "word", 0, 0.3, 0, "easeOut", { sx0: 0.55, sy0: 0.55, sx1: 1, sy1: 1 }, { durationMode: "fixed" }),
      presetMove("opacity", "word", 0, 0.3, 0, "easeOut", { o0: 0, o1: 1 }, { durationMode: "fixed" }),
    ]),
  },
  {
    name: "Coupled Fade-Rotate",
    note: "A condition link: the first word fades in slowly, and the moment its opacity reaches 0.1 — before the word is really visible — a rotation fires, so the word is already turning as it appears. The two moves read as one coupled motion.",
    spec: v2([coupledFade, coupledRotate], {
      links: [
        {
          id: "preset-link-coupled",
          from: "",
          to: coupledRotate.id,
          offset: 0,
          condition: {
            unit: { kind: "word", index: 0 },
            attr: "opacity",
            op: ">=",
            value: 0.1,
          },
        },
      ],
    }),
  },
];

// ---------------------------------------------------------------------------
// CSS export — compiles a strategy to standalone CSS keyframes + classes.
// Stagger is a fraction of the move window: element i of n starts at
// start + stagger × duration × i/(n−1) and animates to the window's end.
// In CSS that is expressed through --i and --n custom properties, which
// the applying page sets on each target element.
// ---------------------------------------------------------------------------

function cssEasing(id: EasingId): string {
  switch (id) {
    case "linear":
      return "linear";
    case "easeIn":
      return "cubic-bezier(0.55, 0, 1, 0.45)";
    case "easeOut":
      return "cubic-bezier(0, 0.55, 0.45, 1)";
    case "easeInOut":
      return "cubic-bezier(0.65, 0, 0.35, 1)";
    case "backOut":
      return "cubic-bezier(0.34, 1.56, 0.64, 1)";
    case "snap":
      return "cubic-bezier(0.16, 1, 0.3, 1)";
  }
}

function keyframeBody(move: Move, which: "from" | "to"): string {
  const p = move.params;
  const n = (k: string, f: number) => numVal(p[k], f);
  const s = (k: string, f: string) => (typeof p[k] === "string" ? (p[k] as string) : f);
  const parts: string[] = [];
  switch (move.prim) {
    case "position":
      parts.push(
        `transform: translate(${n(which === "from" ? "x0" : "x1", 0)}px, ${n(which === "from" ? "y0" : "y1", 0)}px);`,
      );
      break;
    case "scale":
      parts.push(
        `transform: scale(${n(which === "from" ? "sx0" : "sx1", 1)}, ${n(which === "from" ? "sy0" : "sy1", 1)});`,
      );
      break;
    case "rotation":
      parts.push(`transform-origin: ${n("pivotX", 50)}% ${n("pivotY", 50)}%;`);
      parts.push(`transform: rotate(${n(which === "from" ? "a0" : "a1", 0)}deg);`);
      break;
    case "opacity":
      parts.push(`opacity: ${n(which === "from" ? "o0" : "o1", 1)};`);
      break;
    case "color":
      parts.push(`color: ${s(which === "from" ? "c0" : "c1", "#ffffff")};`);
      break;
    case "blur":
      parts.push(`filter: blur(${n(which === "from" ? "b0" : "b1", 0)}px);`);
      break;
    case "tracking":
      parts.push(`letter-spacing: ${n(which === "from" ? "t0" : "t1", 0)}px;`);
      break;
    case "kerning":
      parts.push(
        `/* pair "${s("pair", "av")}": apply letter-spacing ${n(which === "from" ? "k0" : "k1", 0)}px to the first letter of each pair in scope */`,
      );
      break;
    case "skew":
      parts.push(
        `transform: skew(${n(which === "from" ? "kx0" : "kx1", 0)}deg, ${n(which === "from" ? "ky0" : "ky1", 0)}deg);`,
      );
      break;
    case "content":
      parts.push(
        which === "from"
          ? `/* content change (${s("mode", "upper")}) happens at ${Math.round(n("swapAt", 0.5) * 100)}% — CSS alone can't change text; do it in JS at that point of the timeline (diff morph: animate only the characters that differ) */`
          : `/* (see from-frame note) */`,
      );
      break;
  }
  return parts.join("\n    ");
}

function targetNote(move: Move): string {
  const t = move.target;
  if (!t || t.kind === "all") return "";
  switch (t.kind) {
    case "word":
      return ` /* addressed: word ${t.index + 1} only */`;
    case "line":
      return ` /* addressed: line ${t.index + 1} only */`;
    case "lineWord":
      return ` /* addressed: word ${t.word + 1} of line ${t.line + 1} only */`;
    case "char":
      return ` /* addressed: char ${t.char + 1} of word ${t.word + 1} only */`;
    case "spawn":
      return ` /* addressed: spawned unit from directive ${t.directive} */`;
    case "group":
      return ` /* addressed: group ${t.group} */`;
  }
}

export function strategyToCss(spec: StrategySpec, name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "strategy";
  const starts = resolveStarts(spec);
  const blocks: string[] = [
    `/* ${name} — exported from Prims Playground`,
    `   Apply .${slug}-<prim>-<granularity> to each target element and set`,
    `   --i to the element's index within its granularity for stagger.`,
    `   The JSON spec is the faithful form: it carries spawn directives,`,
    `   links, addresses, and groups, which CSS can only note in comments. */`,
  ];
  if (spec.groups.length > 0) {
    blocks.push(
      `/* groups: ${spec.groups.map((g) => `${g.name} (${g.kind}, lines ${g.lines.map((l) => l + 1).join(", ") || "—"})`).join("; ")} */`,
    );
  }
  spec.moves
    .filter((m) => m.enabled)
    .forEach((move, i) => {
      const kf = `${slug}-${move.prim}-${i}`;
      const effStart = starts.get(move.id) ?? numVal(move.start);
      const condLink = spec.links.find((l) => l.to === move.id && l.condition);
      const linked = spec.links.some((l) => l.to === move.id && !l.condition);
      const linkNote = condLink?.condition
        ? `\n  /* start is condition-linked: it fires when ${conditionText(condLink.condition)} first becomes true — CSS can't evaluate conditions; the DSL/JSON form is the faithful one */`
        : linked
          ? `\n  /* start is linked: it begins when its source move ends (see JSON spec) */`
          : "";
      const stretchNote =
        (move.durationMode ?? "stretch") === "stretch"
          ? `\n  /* duration is relative: in the playground this move stretches across each unit's own sung duration; the seconds here are the untimed fallback */`
          : "";
      blocks.push(
        `@keyframes ${kf} {\n  from {\n    ${keyframeBody(move, "from")}\n  }\n  to {\n    ${keyframeBody(move, "to")}\n  }\n}`,
        `.${slug}-${move.prim}-${move.granularity} {${targetNote(move)}\n  animation: ${kf} ${numVal(move.duration)}s ${cssEasing(move.easing)} both;\n  animation-delay: calc(${effStart}s + var(--i, 0) * ${(numVal(move.stagger) * numVal(move.duration)).toFixed(3)}s / max(1, var(--n, 1) - 1));${linkNote}${stretchNote}\n}`,
      );
    });
  for (const d of spec.directives) {
    const what =
      d.unit === "text"
        ? `text "${d.text}"`
        : d.unit === "svg"
          ? "an SVG graphic"
          : `a ${d.shape} shape (${d.sides} sides/points)`;
    blocks.push(
      `/* spawn directive ${d.id}: ${what} at left: ${numVal(d.x)}%; top: ${numVal(d.y)}%;`,
      `   font-size: ${numVal(d.size)}em; color: ${d.color}; position: absolute;`,
      `   it spawns in over ${numVal(d.duration)}s starting at ${numVal(d.start)}s and is`,
      `   removed after its ${numVal(d.lifetime)}s lifetime. Prims addressed to it`,
      `   use the animation classes above with target spawn:${d.id}. */`,
    );
  }
  return blocks.join("\n\n") + "\n";
}
