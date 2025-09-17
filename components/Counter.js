"use client"
import React, { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-4 border rounded-xl shadow-md w-60 text-center">
      <h2 className="text-xl font-bold mb-2">Räknare</h2>
      <p className="text-lg mb-4">{count}</p>
      <div className="flex gap-2 justify-center">
        <button 
          onClick={() => setCount(count - 1)} 
          className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          -
        </button>
        <button 
          onClick={() => setCount(count + 1)} 
          className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          +
        </button>
      </div>
    </div>
  )
}
