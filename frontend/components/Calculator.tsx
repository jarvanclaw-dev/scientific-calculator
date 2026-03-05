'use client'

import { useState, useEffect } from 'react'

interface HistoryEntry {
  expression: string
  result: number
  timestamp: string
}

export default function Calculator() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/history')
      const data = await response.json()
      setHistory(data.history)
    } catch (error) {
      console.error('Failed to fetch history:', error)
    }
  }

  const executeCalculation = async (expression: string) => {
    setLoading(true)
    setInput(expression)

    try {
      const response = await fetch('http://localhost:8000/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expression }),
      })

      const data = await response.json()

      if (data.success) {
        setResult(data.result.toString())
        fetchHistory()
      } else {
        setResult(data.error || 'Calculation failed')
      }
    } catch (error) {
      setResult('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (input.trim()) {
        executeCalculation(input)
      }
    }
  }

  const clearCalculation = () => {
    setInput('')
    setResult('')
  }

  const addToInput = (value: string) => {
    setInput(input + value)
  }

  const formatNumber = (num: string) => {
    const parsed = parseFloat(num)
    if (isNaN(parsed)) return num
    // Remove trailing zeros and unnecessary decimal point
    return parsed.toString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Calculator */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
          <h1 className="text-2xl font-bold text-white text-center mb-6">Scientific Calculator</h1>

          {/* Display */}
          <div className="mb-6 space-y-2">
            <div className="text-right">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter expression..."
                className="w-full bg-gray-800 text-white text-right text-xl p-4 rounded-xl border border-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className={`text-right text-2xl font-semibold text-blue-400 p-3 rounded-lg bg-gray-800/50 ${result ? 'block' : 'hidden'}`}>
              {result}
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-5 gap-2 mb-4">
            <button
              onClick={() => addToInput('Math.sqrt(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              √
            </button>
            <button
              onClick={() => addToInput('Math.sin(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              sin
            </button>
            <button
              onClick={() => addToInput('Math.cos(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              cos
            </button>
            <button
              onClick={() => addToInput('Math.tan(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              tan
            </button>
            <button
              onClick={() => addToInput('(')}
              className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition"
            >
              (
            </button>

            <button
              onClick={() => addToInput('Math.pow(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              xʸ
            </button>
            <button
              onClick={() => addToInput('Math.asin(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              asin
            </button>
            <button
              onClick={() => addToInput('Math.acos(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              acos
            </button>
            <button
              onClick={() => addToInput('Math.atan(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              atan
            </button>
            <button
              onClick={() => addToInput(')')}
              className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition"
            >
              )
            </button>

            <button
              onClick={() => addToInput('Math.log(')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-lg font-medium transition"
            >
              log
            </button>
            <button
              onClick={() => executeCalculation(input)}}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-bold transition"
            >
              =
            </button>
            <button
              onClick={clearCalculation}
              className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg font-medium transition"
            >
              C
            </button>
            <div className="col-span-1"></div>
            <button
              onClick={() => addToInput('^')}
              className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition"
            >
              ^
            </button>

            <button onClick={() => addToInput('7')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              7
            </button>
            <button onClick={() => addToInput('8')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              8
            </button>
            <button onClick={() => addToInput('9')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              9
            </button>
            <button onClick={() => addToInput('/')} className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition">
              /
            </button>

            <button onClick={() => addToInput('4')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              4
            </button>
            <button onClick={() => addToInput('5')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              5
            </button>
            <button onClick={() => addToInput('6')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              6
            </button>
            <button onClick={() => addToInput('*')} className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition">
              ×
            </button>

            <button onClick={() => addToInput('1')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              1
            </button>
            <button onClick={() => addToInput('2')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              2
            </button>
            <button onClick={() => addToInput('3')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              3
            </button>
            <button onClick={() => addToInput('-')} className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition">
              −
            </button>

            <button onClick={() => addToInput('0')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition col-span-2">
              0
            </button>
            <button onClick={() => addToInput('.')} className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg font-medium transition">
              .
            </button>
            <button onClick={() => addToInput('+')} className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg font-medium transition">
              +
            </button>
          </div>
        </div>

        {/* History */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-white">History</h2>
            <button
              onClick={clearCalculation}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Clear History
            </button>
          </div>

          {history.length === 0 ? (
            <p className="text-gray-400 text-center">No calculations yet</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {history.map((entry, index) => (
                <div
                  key={index}
                  onClick={() => executeCalculation(entry.expression)}
                  className="bg-gray-800/50 p-3 rounded-lg text-gray-300 hover:bg-gray-700 cursor-pointer text-sm"
                >
                  <div>{entry.expression} = {entry.result}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}