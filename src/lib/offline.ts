
// Offline query storage and sync utility
export function saveOfflineQuery(query: string) {
  const queries = JSON.parse(localStorage.getItem("offlineQueries") || "[]") as Array<{ query: string; timestamp: number }>;
  queries.push({ query, timestamp: Date.now() });
  localStorage.setItem("offlineQueries", JSON.stringify(queries));
}

export function getOfflineQueries(): Array<{ query: string; timestamp: number }> {
  return JSON.parse(localStorage.getItem("offlineQueries") || "[]") as Array<{ query: string; timestamp: number }>;
}

export function clearOfflineQueries() {
  localStorage.removeItem("offlineQueries");
}

export async function syncOfflineQueries(sendQuery: (query: string) => Promise<any>) {
  const queries = getOfflineQueries();
  for (const q of queries) {
    await sendQuery(q.query);
  }
  clearOfflineQueries();
}
