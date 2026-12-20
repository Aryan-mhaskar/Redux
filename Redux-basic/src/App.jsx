import { useDispatch, useSelector } from "react-redux"
import { decrement, increment, incrementByAmount, reset } from "./redux/features/CounterSlice"
import { useState } from "react"

const App = () => {
  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)

  const [num, setNum] = useState(0)

  return (
    <div className="flex ">
      <h1 className="bg-amber-300 text-fuchsia-900 w-4 m-2.5">{count}</h1>

      <button className="bg-blue-400 m-2.5"
        onClick={() => {
          dispatch(increment())
        }}>
        Increment
      </button>

      <button className="bg-cyan-400 m-2.5"
        onClick={() => {
          dispatch(decrement())
        }}>
        decrement
      </button>

      <button className="bg-emerald-600 m-2.5"
        onClick={() => {
          dispatch(incrementByAmount(Number(num)))
        }}>
        Increment by Amount
      </button>

      <input type="number"
      className="bg-amber-100 m-2.5 border-2" 
      value={num}
      onChange={(e)=>{
        setNum(e.target.value)
      }} />

      <button className="bg-blue-600 m-2.5"
      onClick={()=>{
        dispatch(reset())
      }}>
        Reset
      </button>

    </div>
  )
}

export default App
