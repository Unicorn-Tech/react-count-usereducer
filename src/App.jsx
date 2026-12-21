import { useReducer } from 'react'
function reducer(state,action){
    switch(action){
      case "increment":
        return state+1;
      case "decrement" :
        return state-1;
      case "reset":
        return 0;
      default:
        return state;    
    }
  }
function App() {
  const [count, dispatch] = useReducer(reducer,0)

  return (
    <div>
      <h2>Count :{count}</h2>

      <button onClick={()=>dispatch('increment')}>
        Increment +
      </button>
    <button onClick={()=>dispatch('decrement')}>
        Decrement -
      </button>
      <button onClick={()=>dispatch('reset')}>
        Reset
      </button>

    </div>
  )

}

export default App
