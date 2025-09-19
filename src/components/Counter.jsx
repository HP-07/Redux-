import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
  asyncIncrement,
} from "../redux/counterSlice";
import "./Counter.scss";

function Counter() {
  const count = useSelector((state) => state.counter.value);
  const status = useSelector((state) => state.counter.status);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  return (
    <div className="counter">
      <h2>Redux Counter App 🚀</h2>
      <h1>{count}</h1>

      <div className="btn-group">
        <button onClick={() => dispatch(increment())}>+1</button>
        <button className="danger" onClick={() => dispatch(decrement())}>
          -1
        </button>
      </div>

      <div className="btn-group">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button onClick={() => dispatch(incrementByAmount(amount))}>
          Add Amount
        </button>
        <button onClick={() => dispatch(asyncIncrement())}>Async Add</button>
      </div>

      <p>Status: {status}</p>
      <button className="reset-btn" onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
