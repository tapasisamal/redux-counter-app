import { useSelector, useDispatch } from "react-redux";
import { addCounter, increment, decrement, deleteCounter, reset } from "./features/counterSlice";

function App(){

  const counters = useSelector((state) => state.counter.counters)
  const dispatch = useDispatch()

  return(
    <div>
      <h1>Counters</h1>
      <button onClick={() => dispatch(addCounter())}>Add</button>

      {counters.map((counter)=> (
        <div key={counter.id}>
          <h2>{counter.value}</h2>

          <button onClick={() => dispatch(increment(counter.id))}>+</button>
          <button onClick={() => dispatch(decrement(counter.id))}>-</button>
          <button onClick={() => dispatch(deleteCounter(counter.id))}>Delete</button>
          <button onClick={() => dispatch(reset(counter.id))}>Reset</button>

        </div>
      ))}
    </div>
  )
}

export default App