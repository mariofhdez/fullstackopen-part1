import { useState } from 'react'

const Button = ({handleClick, text}) => <button onClick={handleClick}>{text}</button>

function average( good, bad, total) {
  console.log(good, bad, total)
  if(total === 0) return 0;
  const sum = good * 1 + bad * -1
  return sum / total;
} 

const StatisticsLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value} {(text==="positive")? '%':'' }</td>
    </tr>
  )
}

const Statistics = ({ good, neutral, bad, total, avg, positive }) => {
  console.log(total, avg)
  if (total === 0) {
    return <p>No feedback given</p>
  }

  return (
    <>
      <h1>statistics</h1>
      <table>
        <tbody>
          <StatisticsLine text="good" value={good}/>
          <StatisticsLine text="neutral" value={neutral}/>
          <StatisticsLine text="bad" value={bad}/>
          <StatisticsLine text="all" value={total}/>
          <StatisticsLine text="average" value={avg}/>
          <StatisticsLine text="positive" value={positive} />
        </tbody>
      </table>
    </>
  )
}


const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const [total, setTotal] = useState(0)

  const [avg, setAvg] = useState(0)
  const [positive, setPositive] = useState(0)

  const handleGood = () => {
    const g = good + 1
    const t = total + 1
    setTotal(t)
    setGood(g)
    setAvg(average(g, bad, t))
    setPositive(g/t*100)
  }

  const handleNeutral = () => {
    const n = neutral + 1
    const t = total +1
    setNeutral(n)
    setTotal(t)
    setAvg(average(good, bad, t))
    setPositive(good/t*100)
  }

  const handleBad = () => {
    const b = bad + 1
    const t = total +1
    setTotal(t)
    setBad(b)
    setAvg(average(good, b, t))
    setPositive(good/t*100)
  }

  return (
    <>
      <h1>give feedback</h1>
      <Button handleClick={handleGood} text="good" />
      <Button handleClick={handleNeutral} text="neutral" />
      <Button handleClick={handleBad} text="bad" />
      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        total={total}
        avg={avg}
        positive={positive}
      />
    </>
  )
}

export default App
