import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'


function Player({ name, score, onIncrement }) {
  return (
    <div className="player-card">
      <h2>{name}</h2>
      <p className="score">{score}</p>
      <button onClick={onIncrement}>+1 Point</button>
    </div>
  )
}

function App() {
  const [players, setPlayers] = useState([
    { name: 'Player 1', score: 0 },
    { name: 'Player 2', score: 0 }
  ])

  // Increment score for a player by index
  const incrementScore = idx => {
    setPlayers(players =>
     players.map((player, i) => {
      if (i === idx) {
          // Create a new object for the player we want to update
          return {
            ...player,                 // copy everything from player
            score: player.score + 1    // then overwrite score
          }
        } else {
          // Just return the player unchanged
          return player
        }
      })
    )
  }

  // Announce winner when someone reaches 10
  useEffect(() => {
    players.forEach(player => {
      if (player.score === 10) {
        alert(`${player.name} wins!`)
      }
    })
  }, [players])

  return (
    <div className="container">
      <h1>Counter Game</h1>
      <div className="scoreboard">
        {players.map((player, idx) => (
          <Player
            key={player.name}
            name={player.name}
            score={player.score}
            onIncrement={() => incrementScore(idx)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
