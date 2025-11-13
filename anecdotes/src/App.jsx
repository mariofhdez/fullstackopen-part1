import { useState } from "react";

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min)
  max = Math.floor(max);
  return Math.floor(Math.random() * (max-min+1) + min)
}

Array.prototype.max = function() {
  return Math.max.apply(null, this);
};

const Anecdote = ({anecdote, votes}) => {
  return (
    <>
      <p>{anecdote}</p>
      <p>Has {votes} votes</p>
    </>
  )
}

const MastVoted = ({anecdote, votes}) => {
  if(votes === 0) {
    return (
      <p>There is no Most Voted anecdote yet</p>
    )
  }
  return(
    <>
      <h1>Anecdote with most votes</h1>
      <Anecdote anecdote={anecdote} votes={votes} />
    </>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [votes, setVotes] = useState([0,0,0,0,0,0,0])
  console.log(votes)

  const [selected, setSelected] = useState(0)
  const [mostVoted, setMostVoted] = useState(0)

  const onNextAnecdote = () => {
    const random = getRandomIntInclusive(0,(anecdotes.length - 1))
    console.log(random)
    setSelected(random)
  }

  const onVote = () => {
    const copy = [...votes]
    copy[selected] +=1
    setVotes(copy)
    setMostVoted(copy.indexOf(copy.max()))
  }

  return(
    <>
      <Anecdote anecdote={anecdotes[selected]} votes={votes[selected]} />
      <button onClick={onVote}>vote</button>
      <button onClick={onNextAnecdote}>next anecdote</button>
      <MastVoted anecdote={anecdotes[mostVoted]} votes={votes[mostVoted]} />
    </>
  )
}

export default App