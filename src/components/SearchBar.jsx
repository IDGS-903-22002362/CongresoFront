import { useState } from 'react'

export default function SearchBar({ initial = '', onSearch }) {
  const [q, setQ] = useState(initial)
  const submit = (e) => {
    e && e.preventDefault()
    onSearch && onSearch(q.trim())
  }
  return (
    <form className="flex gap-2 items-center my-4" onSubmit={submit}>
      <input 
        value={q} 
        onChange={(e) => setQ(e.target.value)} 
        placeholder="Buscar por nombre..." 
        className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
      />
      <button 
        type="submit" 
        className="px-6 py-2 rounded-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
      >
        Buscar
      </button>
    </form>
  )
}
