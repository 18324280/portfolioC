import { useState } from 'react'
import Q1 from './questions/Q1'
import Q2 from './questions/Q2'
import Q3 from './questions/Q3'
import Q4 from './questions/Q4'
import Q5 from './questions/Q5'

export default function App() {
  const [activeQuestion, setActiveQuestion] = useState(1)

  return (
    <div className="app">
      <h1>React Native Reflection</h1>
      <nav>
        {[1, 2, 3, 4, 5].map((number) => (
          <button
            key={number}
            className={activeQuestion === number ? 'active' : ''}
            onClick={() => setActiveQuestion(number)}
          >
            Q{number}
          </button>
        ))}
      </nav>
      {activeQuestion === 1 && <Q1 />}
      {activeQuestion === 2 && <Q2 />}
      {activeQuestion === 3 && <Q3 />}
      {activeQuestion === 4 && <Q4 />}
      {activeQuestion === 5 && <Q5 />}
    </div>
  )
}