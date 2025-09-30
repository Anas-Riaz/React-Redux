import { useSelector, useDispatch } from "react-redux";
import classes from './Counter.module.css';
import { counterActions } from "../store/counterSlice.js";

const Counter = () => {
  const counter = useSelector(state => state.counter.counter);
  const show = useSelector(state => state.counter.showCounter);
  const dispatch = useDispatch();

  const incrementHandler = ()=> {
    dispatch(counterActions.increment());
  }
  const decrementHandler = ()=> {
    dispatch(counterActions.decrement())
  }
  const increaseHandler = () => {
    dispatch(counterActions.increase(5));
  }
  const resetHandler = ()=> {
    dispatch(counterActions.reset())
  }
  const toggleCounterHandler = () => {
    dispatch(counterActions.toggle());
  };

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {show && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={decrementHandler} disabled={!show}>Decrement</button>
        <button onClick={resetHandler} disabled={!show}>Reset</button>
        <button onClick={incrementHandler} disabled={!show}>Increment</button>
        <button onClick={increaseHandler} disabled={!show}>Increase by 5</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;





















// import { Component } from "react";
// import { connect } from "react-redux"

// class Counter extends Component{
  
//   incrementHandler= () => {
//     this.props.increment()
//   }
//   decrementHandler = () => {
//     this.props.decrement()
//   }
//   resetHandler = () => {
//     this.props.reset()
//   }
//   toggleCounterHandler = () => {}

//   render(){
//     return(
//       <main className={classes.counter}>
//         <h1>Redux Counter</h1>
//         <div className={classes.value}>{this.props.counter}</div>
//         <div>
//           <button onClick={this.decrementHandler.bind(this)}>Decrement</button>
//           <button onClick={this.resetHandler.bind(this)}>Reset</button>
//           <button onClick={this.incrementHandler.bind(this)}>Increment</button>
//         </div>
//         <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
//       </main>
//     )
//   }
// };

// // connect when executed returns a function as a value which then is executed with the component. 
// // connect needs 2 arguments, and both are functions.
// const mapStateToProps = (state) => {
//   return {
//     counter : state.counter 
//   }
// }

// const mapDispatchToProps = (dispatch) => {
//   return {
//     increment: ()=>{ dispatch ({type: "increment"})},
//     decrement: ()=>{ dispatch ({type: "decrement"})},
//     reset : ()=>{ dispatch ({type: "reset"})}
//   }
// }

// export default connect(mapStateToProps ,mapDispatchToProps)(Counter);