import { useReducer } from "react"

const actions = {
  addDigit: 'add-digit',
  chooseOperation: 'choose-operation',
  clear: 'clear',
  delete: 'delete',
  evaluate: 'evaluate'
}

const reducer = (state, { type, payload }) => {
  if (!type) return state

  switch (type) {
    case actions.addDigit: {
      const cur = state.currentOperand ?? ''

      if (payload.digit === '.' && cur.includes('.')) return state

      if (cur === '0' && payload.digit !== '.') {
        return { ...state, currentOperand: payload.digit }
      }

      if (payload.digit === '0' && cur === '0') return state

      const newCurrent = `${cur}${payload.digit}`
      return { ...state, currentOperand: newCurrent }
    }

    case actions.chooseOperation: {
      if (state.currentOperand == null && state.previousOperand == null) return state
      if (state.currentOperand == null) return { ...state, operation: payload.operation }

      return {
        ...state,
        previousOperand: state.currentOperand,
        operation: payload.operation,
        currentOperand: null,
      }
    }

    case actions.clear:
      return { currentOperand: '0', previousOperand: null, operation: null }

    case actions.delete: {
      if (!state.currentOperand) return state
      const newValue = state.currentOperand.slice(0, -1)
      return { ...state, currentOperand: newValue || '0' }
    }

    case actions.evaluate: {
      if (state.currentOperand == null || state.previousOperand == null || state.operation == null) return state
      const prev = parseFloat(state.previousOperand)
      const curr = parseFloat(state.currentOperand)
      if (isNaN(prev) || isNaN(curr)) return state

      let computation = 0
      switch (state.operation) {
        case '+': computation = prev + curr; break
        case '-': computation = prev - curr; break
        case '*': computation = prev * curr; break
        case '÷': computation = prev / curr; break
        default: return state
      }

      return { currentOperand: String(computation), previousOperand: null, operation: null }
    }

    default:
      return state
  }
}

function App() {
  const initialState = { currentOperand: '0', previousOperand: null, operation: null }
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(reducer, initialState)

  return(
    /* Main Div */
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      {/* Container Div */}
      <div className="bg-blue-100 border text-center h-95 w-70 text-wrap text-2xl flex flex-col shadow-2xl drop-shadow-md rounded-2xl p-4 mx-auto transition-transform transform hover:scale-105">
      <div className="h-21 bg-blue-950 text-white">
        <div className="text-xl text-cyan-100">{previousOperand ?? ''} {operation ?? ''}</div>
        <div className="text-2xl text-wrap">{currentOperand}</div>
      </div>

    {/* buttons */}
    <div className="flex flex-col justify-evenly h-full gap-0">
      <div className="flex justify-between h-full">
      <button onClick={() => dispatch({ type: actions.clear })} className="flex-2 hover:bg-blue-50 font-semibold">AC</button>
      <button onClick={() => dispatch({ type: actions.delete })} className="flex-1 text-red-700 font-semibold hover:bg-blue-50">DEL</button>
      <button onClick={() => dispatch({ type: actions.chooseOperation, payload: { operation: '÷' } })} className="flex-1 hover:bg-blue-50">&divide;</button>
      </div>

      <div className="flex justify-between h-full">
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '1' } })} className="flex-1 hover:bg-blue-50">1</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '2' } })} className="flex-1 hover:bg-blue-50">2</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '3' } })} className="flex-1 hover:bg-blue-50">3</button>
      <button onClick={() => dispatch({ type: actions.chooseOperation, payload: { operation: '*' } })} className="flex-1 hover:bg-blue-50">*</button>
      </div>

      <div className="flex justify-between h-full">
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '4' } })} className="flex-1 hover:bg-blue-50">4</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '5' } })} className="flex-1 hover:bg-blue-50">5</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '6' } })} className="flex-1 hover:bg-blue-50">6</button>
      <button onClick={() => dispatch({ type: actions.chooseOperation, payload: { operation: '+' } })} className="flex-1 hover:bg-blue-50">+</button>
      </div>

      <div className="flex justify-between h-full">
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '7' } })} className="flex-1 hover:bg-blue-50">7</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '8' } })} className="flex-1 hover:bg-blue-50">8</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '9' } })} className="flex-1 hover:bg-blue-50">9</button>
      <button onClick={() => dispatch({ type: actions.chooseOperation, payload: { operation: '-' } })} className="flex-1 hover:bg-blue-50">-</button>
      </div>

      <div className="flex justify-between h-full">
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '.' } })} className="flex-2 hover:bg-blue-50">.</button>
      <button onClick={() => dispatch({ type: actions.addDigit, payload: { digit: '0' } })} className="flex-1 hover:bg-blue-50">0</button>
      <button onClick={() => dispatch({ type: actions.evaluate })} className="flex-1 hover:bg-blue-50 font-semibold">=</button>
      </div>
    </div>

      </div>
    </div>
  )
}

export default App
