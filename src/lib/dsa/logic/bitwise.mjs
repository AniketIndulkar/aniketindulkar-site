// AND / OR / XOR over small non-negative integers.
//
// Deliberately bounded to 0–15 so every value fits in four bits and
// JavaScript's 32-bit bitwise operators cannot surprise anyone with a sign bit.

export const BITWISE_OPERATIONS = /** @type {const} */ (['AND', 'OR', 'XOR']);

export const BITWISE_SYMBOL = { AND: '&', OR: '|', XOR: '^' };

export const BITWISE_MAX = 15;
export const BITWISE_BITS = 4;

/** Clamp to the slider's domain and drop anything that is not an integer. */
export function clampOperand(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(BITWISE_MAX, Math.max(0, Math.trunc(n)));
}

/** Most-significant-bit-first bit array of fixed width. */
export function toBits(value, width = BITWISE_BITS) {
  const n = clampOperand(value);
  return Array.from({ length: width }, (_, i) => (n >> (width - 1 - i)) & 1);
}

export function toBinaryString(value, width = BITWISE_BITS) {
  return toBits(value, width).join('');
}

/** Apply one operation. Unknown names fall back to AND rather than throwing. */
export function applyBitwise(operation, a, b) {
  const x = clampOperand(a);
  const y = clampOperand(b);
  if (operation === 'OR') return x | y;
  if (operation === 'XOR') return x ^ y;
  return x & y;
}

/** Everything the calculator renders for one state. */
export function bitwiseState(operation, a, b) {
  const op = BITWISE_OPERATIONS.includes(operation) ? operation : 'AND';
  const x = clampOperand(a);
  const y = clampOperand(b);
  const result = applyBitwise(op, x, y);
  return {
    operation: op,
    symbol: BITWISE_SYMBOL[op],
    a: x,
    b: y,
    result,
    bits: { a: toBits(x), b: toBits(y), result: toBits(result) },
    expression: `${x} ${BITWISE_SYMBOL[op]} ${y} = ${result}`,
    binaryExpression: `${toBinaryString(x)} ${BITWISE_SYMBOL[op]} ${toBinaryString(y)} = ${toBinaryString(result)}`,
  };
}
