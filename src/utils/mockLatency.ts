/**
 * Simulates network latency between min and max milliseconds (default: 400 - 1000 ms)
 */
export async function simulateLatency(minMs: number = 400, maxMs: number = 1000): Promise<void> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, delay));
}
