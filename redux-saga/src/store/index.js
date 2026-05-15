/**
 * STORE — holds state, runs reducer on each dispatch, runs middleware (including saga).
 *
 * Order matters: `applyMiddleware(sagaMiddleware)` wraps dispatch so sagas see actions.
 * After `createStore`, we must `sagaMiddleware.run(rootSaga)` once to start listening.
 */

import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import reducer from './reducer.js';
import rootSaga from './sagas.js';

const sagaMiddleware = createSagaMiddleware();

export const store = createStore(reducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);
