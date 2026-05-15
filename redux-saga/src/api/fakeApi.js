/**
 * Fake async API — returns a Promise so the saga can `yield call(fetchUser)`.
 * No real network; good for learning the saga flow without CORS or servers.
 */

const DELAY_MS = 800;

export function fetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Uncomment to simulate failure and see FETCH_USER_FAILURE in the UI:
      // reject(new Error('Simulated network error'));
      resolve({ id: 1, name: 'Ada Lovelace', role: 'Learner' });
    }, DELAY_MS);
  });
}
