import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice.js";
import authReducer from "./authSlice.js";


const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer
  }
});

export default store;

// const counterReducer = (state = INITIAL_STATE, action) => {
//   switch (action.type) {
//     case "increment":
//       // never mutate the state directly instead return a new piece of state object by copying the old state and updating the values
//       return {
//         counter: state.counter + 1,
//         showCounter: state.showCounter,
//       };
//     case "decrement":
//       return {
//         counter: state.counter - 1,
//         showCounter: state.showCounter,
//       };
//     case "increase":
//       return {
//         counter: state.counter + action.amount,
//         showCounter: state.showCounter,
//       }; // action carries the extra data
//     case "reset":
//       return {
//         counter: 0,
//         showCounter: state.showCounter,
//       };
//     case "toggle":
//       return {
//         showCounter: !state.showCounter,
//         counter: state.counter,
//       };
//     default:
//       return state;
//   }
// };
