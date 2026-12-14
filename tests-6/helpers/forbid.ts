// Temporarily disables built-ins that a question asks you to write yourself, so a solution that
// calls them fails with a clear message instead of passing. Everything is restored afterwards, even
// when the solution throws.
//
//   const sorted = withForbidden(['Array.prototype.sort'], () => mergeSort(input));

type ForbiddenName =
  | 'Array.prototype.sort'
  | 'Array.prototype.toSorted'
  | 'Array.prototype.indexOf'
  | 'Array.prototype.lastIndexOf'
  | 'Array.prototype.includes'
  | 'Array.prototype.findIndex'
  | 'Array.prototype.flat'
  | 'Array.prototype.flatMap'
  | 'TypedArray.prototype.sort'
  | 'structuredClone'
  | 'Object.groupBy'
  | 'Map.groupBy';

const TypedArrayPrototype = Object.getPrototypeOf(Int8Array.prototype) as object;

const targets: Record<ForbiddenName, [object, string]> = {
  'Array.prototype.sort': [Array.prototype, 'sort'],
  'Array.prototype.toSorted': [Array.prototype, 'toSorted'],
  'Array.prototype.indexOf': [Array.prototype, 'indexOf'],
  'Array.prototype.lastIndexOf': [Array.prototype, 'lastIndexOf'],
  'Array.prototype.includes': [Array.prototype, 'includes'],
  'Array.prototype.findIndex': [Array.prototype, 'findIndex'],
  'Array.prototype.flat': [Array.prototype, 'flat'],
  'Array.prototype.flatMap': [Array.prototype, 'flatMap'],
  'TypedArray.prototype.sort': [TypedArrayPrototype, 'sort'],
  structuredClone: [globalThis, 'structuredClone'],
  'Object.groupBy': [Object, 'groupBy'],
  'Map.groupBy': [Map, 'groupBy'],
};

const withForbidden = <R>(names: ForbiddenName[], fn: () => R): R => {
  const saved = names.map((name) => {
    const [owner, key] = targets[name];
    const descriptor = Object.getOwnPropertyDescriptor(owner, key);
    Object.defineProperty(owner, key, {
      configurable: true,
      writable: true,
      value: () => {
        throw new Error(`${name} is not allowed in this question: write it yourself`);
      },
    });
    return { owner, key, descriptor };
  });
  try {
    return fn();
  } finally {
    for (const { owner, key, descriptor } of saved) {
      if (descriptor) Object.defineProperty(owner, key, descriptor);
    }
  }
};

export type { ForbiddenName };
export { withForbidden };
