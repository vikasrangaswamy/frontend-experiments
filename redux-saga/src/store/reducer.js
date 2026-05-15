/**
 * REDUCER — pure function: (state, action) => nextState
 * Rules: no API calls, no randomness you care about, no mutation of `state`.
 * If nothing matches, return the previous state unchanged.
 */

import {
  INCREMENT,
  DECREMENT,
  FETCH_USER_REQUEST,
  FETCH_USER_SUCCESS,
  FETCH_USER_FAILURE,
} from './actions.js';

const initialState = {
  count: 0,
  user: null,
  userLoading: false,
  userError: null,
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };

    case DECREMENT:
      return { ...state, count: state.count - 1 };

    case FETCH_USER_REQUEST:
      return {
        ...state,
        userLoading: true,
        userError: null,
      };

    case FETCH_USER_SUCCESS:
      return {
        ...state,
        userLoading: false,
        user: action.payload,
        userError: null,
      };

    case FETCH_USER_FAILURE:
      return {
        ...state,
        userLoading: false,
        user: null,
        userError: action.payload,
      };

    default:
      return state;
  }
}
