const BASE = 'https://examen220251108192133-hphnfse5d6f0fqbf.canadacentral-01.azurewebsites.net/api'

export async function fetchListado(query) {
  const url = query ? `${BASE}/listado?q=${encodeURIComponent(query)}` : `${BASE}/listado`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error fetching listado')
  return res.json()
}

export async function fetchParticipante(id) {
  const res = await fetch(`${BASE}/participante/${id}`)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const err = new Error(body.message || 'Participante not found')
    err.status = res.status
    throw err
  }
  return res.json()
}

export async function crearParticipante(data) {
  const res = await fetch(`${BASE}/registro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const err = new Error(body.message || 'Error creating participante')
    err.status = res.status
    throw err
  }
  return res.json()
}

export default { fetchListado, fetchParticipante, crearParticipante }
