export type MemoryPair = { name: string; note: string };
export type MemoryCard = MemoryPair & { id: string };

/**
 * Cards for Memory Match: twelve core computer science and IT concepts, each
 * paired with a short plain-English note revealed when the pair is matched.
 */
export const memoryPairs: MemoryPair[] = [
  {
    name: "HTTP",
    note: "The request/response protocol browsers use to fetch pages; methods and status codes live here.",
  },
  {
    name: "DNS",
    note: "Phonebook for the internet: turns names like example.com into IP addresses before a request can go out.",
  },
  {
    name: "TCP",
    note: "Connection-oriented transport that orders, acknowledges and retries packets so data arrives intact.",
  },
  {
    name: "API",
    note: "A defined contract between programs — endpoints, inputs and responses — so implementation details can change.",
  },
  {
    name: "Cache",
    note: "A fast copy of data kept close at hand so the next read skips the slow origin. Invalidation is the hard part.",
  },
  {
    name: "SQL",
    note: "Declarative queries for relational data: joins, filters and indexes do the heavy lifting.",
  },
  {
    name: "Git",
    note: "Distributed version control — commits, branches and merges keep every change reversible.",
  },
  {
    name: "Stack",
    note: "Last-in, first-out structure used for call frames, undo history and parsing; push and pop at one end.",
  },
  {
    name: "Queue",
    note: "First-in, first-out structure for jobs and messages; add at the back and take from the front.",
  },
  {
    name: "Hash table",
    note: "Key-value lookups near O(1): a hash function picks a bucket, and collisions need a plan.",
  },
  {
    name: "Recursion",
    note: "A function that calls itself on a smaller input until it reaches a base case.",
  },
  {
    name: "Load balancer",
    note: "Sits in front of several servers and spreads incoming traffic so no single machine takes the full load.",
  },
];

export const PAIRS_PER_BOARD = memoryPairs.length;

export function shuffle<T>(input: T[]): T[] {
  const list = [...input];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/**
 * Builds a shuffled 24-card board from up to twelve unique pairs. IDs are stable
 * per card so React keys and comparisons stay simple.
 */
export function buildMemoryDeck(pairs: MemoryPair[] = memoryPairs): MemoryCard[] {
  const unique = new Map<string, MemoryPair>();

  for (const pair of pairs) {
    if (!pair.name || unique.has(pair.name)) continue;
    unique.set(pair.name, pair);
    if (unique.size === PAIRS_PER_BOARD) break;
  }

  return shuffle(
    [...unique.values()].flatMap((pair, index) => [
      { ...pair, id: `${index}-a` },
      { ...pair, id: `${index}-b` },
    ]),
  );
}
