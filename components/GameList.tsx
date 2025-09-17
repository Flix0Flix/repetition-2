"use client"
import React, { useState, useEffect } from "react"

export default function GameList() {
  const [games, setGames] = useState<string[]>([])
  const [newGame, setNewGame] = useState("")
  const [sortAlpha, setSortAlpha] = useState(false)

  // Ladda spel från localStorage när komponenten mountas
  useEffect(() => {
    const saved = localStorage.getItem("games")
    if (saved) {
      setGames(JSON.parse(saved))
    }
  }, [])

  // Spara spel i localStorage varje gång listan uppdateras
  useEffect(() => {
    localStorage.setItem("games", JSON.stringify(games))
  }, [games])

  const addGame = () => {
    if (newGame.trim() === "") return
    setGames([...games, newGame])
    setNewGame("")
  }

  const displayedGames = sortAlpha ? [...games].sort() : games

  return (
    <div className="p-4 border rounded-xl shadow-md w-80">
      <h2 className="text-xl font-bold mb-2">Spel-lista</h2>
      <div className="flex gap-2 mb-3">
        <input 
          type="text" 
          value={newGame} 
          onChange={(e) => setNewGame(e.target.value)}
          placeholder="Skriv ditt favoritspel"
          className="border px-2 py-1 rounded-lg w-full"
        />
        <button 
          onClick={addGame}
          className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Lägg till
        </button>
      </div>
      <button 
        onClick={() => setSortAlpha(!sortAlpha)} 
        className="mb-3 px-3 py-1 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
      >
        {sortAlpha ? "Visa i ordning" : "Sortera A-Ö"}
      </button>
      <ul className="list-disc list-inside">
        {displayedGames.map((game, index) => (
          <li key={index}>{game}</li>
        ))}
      </ul>
    </div>
  )
}
