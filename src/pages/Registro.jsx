import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { crearParticipante } from '../api'

export default function Registro() {
  const nav = useNavigate()
  const [form, setForm] = useState({ nombre: '', apellidos: '', email: '', twitter: '', ocupacion: '', avatar: '', aceptaTerminos: false })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handle = (k) => (e) => {
    const val = k === 'aceptaTerminos' ? e.target.checked : e.target.value
    setForm((s) => ({ ...s, [k]: val }))
  }

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!form.nombre || !form.apellidos || !form.email) return setError('Nombre, apellidos y email son obligatorios')
    if (!form.aceptaTerminos) return setError('Debe aceptar términos y condiciones')
    setLoading(true)
    try {
      await crearParticipante(form)
      nav('/participantes')
    } catch (err) {
      setError(err.message || 'Error al registrar')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = "w-full px-4 py-2 rounded-lg border border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
  const labelClass = "block text-sm font-semibold text-slate-700 mb-2"

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-2xl shadow-xl">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Registro de Participante</h2>
          <p className="text-slate-600">Completa el formulario para registrarte en el congreso</p>
        </div>
        
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={labelClass}>Nombre *</label>
            <input value={form.nombre} onChange={handle('nombre')} className={inputClass} required />
          </div>
          
          <div>
            <label className={labelClass}>Apellidos *</label>
            <input value={form.apellidos} onChange={handle('apellidos')} className={inputClass} required />
          </div>
          
          <div>
            <label className={labelClass}>Email *</label>
            <input value={form.email} onChange={handle('email')} type="email" className={inputClass} required />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Twitter</label>
              <input value={form.twitter} onChange={handle('twitter')} placeholder="@usuario" className={inputClass} />
            </div>
            
            <div>
              <label className={labelClass}>Ocupación</label>
              <input value={form.ocupacion} onChange={handle('ocupacion')} className={inputClass} />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>Avatar (URL)</label>
            <input value={form.avatar} onChange={handle('avatar')} placeholder="https://ejemplo.com/avatar.jpg" className={inputClass} />
          </div>
          
          <div className="flex items-start gap-2 p-4 bg-purple-50 rounded-lg">
            <input 
              type="checkbox" 
              checked={form.aceptaTerminos} 
              onChange={handle('aceptaTerminos')} 
              className="mt-1 w-4 h-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
              id="terminos"
            />
            <label htmlFor="terminos" className="text-sm text-slate-700">
              Acepto los términos y condiciones del congreso
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4">
            <button 
              type="button"
              onClick={() => nav('/participantes')}
              className="px-6 py-3 rounded-lg font-semibold text-slate-700 bg-slate-200 hover:bg-slate-300 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Guardando...' : 'Guardar Registro'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
