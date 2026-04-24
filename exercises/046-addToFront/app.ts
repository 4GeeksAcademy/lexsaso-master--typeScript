function addToFront(arr: unknown[], element: number): unknown[] {
  // 1. Usamos unshift para añadir el elemento al principio del array original
  arr.unshift(element);

  // 2. Devolvemos el MISMO array ahora modificado
  return arr;
}

export {};
