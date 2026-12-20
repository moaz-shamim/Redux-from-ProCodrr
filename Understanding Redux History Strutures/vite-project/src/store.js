import { createStore } from "redux";

// Initial Redux state
const initialState = {
  count: 0
};

// Reducer
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + action.payload
      };

    case "DECREMENT":
      return {
        count: state.count - action.payload
      };

    default:
      return state;
  }
}

// Create store
const store = createStore(counterReducer);

export default store;
