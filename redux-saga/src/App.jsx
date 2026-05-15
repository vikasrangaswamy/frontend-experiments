/**
 * UI layer: dispatch actions, read state with selectors.
 * This file has no async logic — that's in sagas + fakeApi.
 */

import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  fetchUserRequest,
} from './store/actions.js';

export default function App() {
  const dispatch = useDispatch();
  const { count, user, userLoading, userError } = useSelector((s) => s);

  return (
    <div style={{ fontFamily: 'system-ui', maxWidth: 480, margin: '2rem auto', padding: 16 }}>
      <h1 style={{ fontSize: '1.25rem' }}>Redux + Redux Saga basics</h1>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: '1rem' }}>Counter (reducer only)</h2>
        <p>Count: <strong>{count}</strong></p>
        <button type="button" onClick={() => dispatch(increment())}>
          +1
        </button>{' '}
        <button type="button" onClick={() => dispatch(decrement())}>
          −1
        </button>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: '1rem' }}>User (saga + fake API)</h2>
        <button
          type="button"
          onClick={() => dispatch(fetchUserRequest())}
          disabled={userLoading}
        >
          {userLoading ? 'Loading…' : 'Fetch user'}
        </button>
        {userError && (
          <p style={{ color: 'crimson' }}>Error: {userError}</p>
        )}
        {user && !userLoading && (
          <pre style={{ background: '#f4f4f5', padding: 12, borderRadius: 8 }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        )}
      </section>
    </div>
  );
}
