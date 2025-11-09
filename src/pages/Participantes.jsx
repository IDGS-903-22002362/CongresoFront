import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ParticipantCard from '../components/ParticipantCard'
import SearchBar from '../components/SearchBar'
import { fetchListado } from '../api'

export default function Participantes() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('search') || searchParams.get('q') || ''

  useEffect(() => {
    setLoading(true)
    fetchListado(q)
      .then((data) => setList(data))
      .catch((err) => setError(err.message || 'Error'))
      .finally(() => setLoading(false))
  }, [q])

  const onSearch = (value) => {
    if (value) setSearchParams({ search: value })
    else setSearchParams({})
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Participantes Registrados</h2>
        <p className="text-slate-600">Explora el listado de participantes del congreso</p>
      </div>
      
      <SearchBar initial={q} onSearch={onSearch} />

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Cargando participantes...</p>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {list && list.length ? (
          list.map((p) => <ParticipantCard key={p.id} p={p} />)
        ) : (
          !loading && (
            <div className="col-span-full text-center py-12 text-slate-500">
              <p className="text-lg">No se encontraron participantes.</p>
            </div>
          )
        )}
      </div>
    </section>
  )
}
