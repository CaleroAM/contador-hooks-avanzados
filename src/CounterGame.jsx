import { useReducer, useRef, useCallback, useEffect, useState } from 'react'

const initialState = { count: 0, history: [], pasos: [] }

// Ejercicio 3: si había algo guardado, arranco con eso
function init(estadoInicial) {
  const guardado = localStorage.getItem('contador')
  return guardado ? JSON.parse(guardado) : estadoInicial
}

function reducer(state, action) {
  switch (action.type) {
    case 'increment': {
      // Ejercicio 2: incrementa con el valor del input (por defecto 1)
      const valor = action.payload ?? 1
      const nuevo = state.count + valor
      return {
        count: nuevo,
        history: [...state.history, `+${valor} (Nuevo valor: ${nuevo})`],
        pasos: [...state.pasos, state.count],
      }
    }
    case 'decrement': {
      const valor = action.payload ?? 1
      const nuevo = state.count - valor
      return {
        count: nuevo,
        history: [...state.history, `-${valor} (Nuevo valor: ${nuevo})`],
        pasos: [...state.pasos, state.count],
      }
    }
    // Ejercicio 1: deshacer la última acción
    case 'undo': {
      if (state.pasos.length === 0) return state
      return {
        count: state.pasos[state.pasos.length - 1],
        history: state.history.slice(0, -1),
        pasos: state.pasos.slice(0, -1),
      }
    }
    case 'reset':
      return initialState
    default:
      return state
  }
}

function CounterGame() {
  const [state, dispatch] = useReducer(reducer, initialState, init)
  const [cantidad, setCantidad] = useState(1)
  const incrementBtnRef = useRef(null)

  // poner el foco en el botón + al cargar
  useEffect(() => {
    incrementBtnRef.current.focus()
  }, [])

  // Ejercicio 3: guardar en localStorage cuando cambia
  useEffect(() => {
    localStorage.setItem('contador', JSON.stringify(state))
  }, [state])

  const handleIncrement = useCallback(() => {
    dispatch({ type: 'increment', payload: cantidad })
  }, [cantidad])

  const handleDecrement = useCallback(() => {
    dispatch({ type: 'decrement', payload: cantidad })
  }, [cantidad])

  const handleUndo = useCallback(() => dispatch({ type: 'undo' }), [])
  const handleReset = useCallback(() => {
    dispatch({ type: 'reset' })
    incrementBtnRef.current.focus()
  }, [])

  return (
    <div className="contador">
      <h2 className={state.count < 0 ? 'negativo' : ''}>{state.count}</h2>

      <label className="cantidad">
        Sumar / restar de a:
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Math.max(1, Number(e.target.value) || 1))}
        />
      </label>

      <div className="botones">
        <button onClick={handleDecrement}>− {cantidad}</button>
        <button ref={incrementBtnRef} onClick={handleIncrement}>+ {cantidad}</button>
      </div>
      <div className="botones">
        <button className="secundario" onClick={handleUndo} disabled={state.pasos.length === 0}>↩ Deshacer</button>
        <button className="secundario" onClick={handleReset}>Reset</button>
      </div>

      <h3>Historial de cambios</h3>
      {state.history.length === 0 ? (
        <p className="vacio">Sin cambios todavía</p>
      ) : (
        <ol>
          {state.history.map((entry, index) => (
            <li key={index}>{entry}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default CounterGame
