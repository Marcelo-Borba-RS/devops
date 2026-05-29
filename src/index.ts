type matchOperations = (x: number, y: number) => number;

export const sum: matchOperations = (a, b) => {
  return a + b;
}

console.log(sum(1, 2));
