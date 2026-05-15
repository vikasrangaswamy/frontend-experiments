/**
 * SAGAS — generator functions run by redux-saga middleware.
 *
 * - `takeLatest`: when FETCH_USER_REQUEST fires, cancel any in-flight fetch and run fresh.
 * - `call(fn, ...args)`: invoke fn (often async); saga pauses until the Promise settles.
 * - `put(action)`: dispatch an action (same as store.dispatch, but saga-friendly).
 *
 * Why not fetch inside the reducer? Reducers must be pure and synchronous.
 * Sagas own side effects (network, timers) and then dispatch plain actions.
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchUser } from '../api/fakeApi.js';
import {
  FETCH_USER_REQUEST,
  fetchUserSuccess,
  fetchUserFailure,
} from './actions.js';

function* fetchUserSaga() {
  try {
    const user = yield call(fetchUser);
    yield put(fetchUserSuccess(user));
  } catch (e) {
    yield put(fetchUserFailure(e?.message ?? 'Unknown error'));
  }
}

/** Root saga: fork watchers. Add more `yield takeEvery` / `takeLatest` here as the app grows. */
export default function* rootSaga() {
  yield takeLatest(FETCH_USER_REQUEST, fetchUserSaga);
}
