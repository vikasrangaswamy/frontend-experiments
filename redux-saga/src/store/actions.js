/**
 * ACTIONS — plain objects that describe "something happened".
 * Convention: { type: string, payload?: any }
 *
 * We export string constants so typos are caught and sagas/reducers stay in sync.
 */

// --- Counter (handled only by the reducer; no saga) ---
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';

export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// --- Fetch user (saga listens for REQUEST; reducer handles all three) ---
export const FETCH_USER_REQUEST = 'FETCH_USER_REQUEST';
export const FETCH_USER_SUCCESS = 'FETCH_USER_SUCCESS';
export const FETCH_USER_FAILURE = 'FETCH_USER_FAILURE';

/** UI dispatches this; saga picks it up and runs async work. */
export const fetchUserRequest = () => ({ type: FETCH_USER_REQUEST });

/** Saga dispatches these after the API resolves or rejects. */
export const fetchUserSuccess = (user) => ({
  type: FETCH_USER_SUCCESS,
  payload: user,
});

export const fetchUserFailure = (message) => ({
  type: FETCH_USER_FAILURE,
  payload: message,
});
