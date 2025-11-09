import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchParticipante } from '../api'

export default function Gafete() {
  const { id } = useParams()
  const nav = useNavigate()
  const [p, setP] = useState(null)
  const [err, setErr] = useState(null)
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    fetchParticipante(id)
      .then(setP)
      .catch((e) => setErr(e.message || 'No encontrado'))
  }, [id])

  if (err) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg inline-block">
          {err}
        </div>
        <div className="mt-6">
          <button onClick={() => nav('/participantes')} className="btn-primary">
            Volver a Participantes
          </button>
        </div>
      </div>
    )
  }

  if (!p) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
        <p className="mt-4 text-slate-600 text-lg">Cargando gafete...</p>
      </div>
    )
  }

  // Generar URL del código QR
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`https://evento.com/participante/${id}`)}`

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center print:hidden">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Gafete de Participante</h2>
          <p className="text-slate-600">Haz clic en la tarjeta para voltearla</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          {/* Gafete Frontal */}
          <div className="perspective-1000 w-full max-w-md mx-auto">
            <div 
              className={`relative w-full transition-transform duration-700 cursor-pointer ${
                flipped ? '[transform:rotateY(180deg)]' : ''
              }`}
              onClick={() => setFlipped(!flipped)}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* FRENTE DEL GAFETE */}
              <div 
                className="w-full bg-white rounded-2xl shadow-2xl overflow-hidden backface-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Patrón decorativo superior */}
                <div className="h-48 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-600 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-0 w-20 h-20 bg-cyan-400 rounded-full -translate-x-8 -translate-y-8"></div>
                    <div className="absolute top-4 right-8 w-16 h-16 border-4 border-cyan-300 transform rotate-45"></div>
                    <div className="absolute top-12 left-1/3 w-12 h-12 bg-blue-500 rounded-full"></div>
                    <div className="absolute bottom-4 right-1/4 w-24 h-24 border-4 border-cyan-400 rounded-full"></div>
                    <div className="absolute top-20 right-12 w-8 h-8 bg-cyan-300 transform rotate-45"></div>
                  </div>
                </div>

                {/* Foto del participante */}
                <div className="flex justify-center -mt-24 mb-4 relative z-10">
                  <div className="w-48 h-48 rounded-full border-8 border-white shadow-xl overflow-hidden bg-white">
                    <img 
                      src={p.avatar || '/image.png'} 
                      alt={p.nombreCompleto}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Información del participante */}
                <div className="px-8 pb-8 text-center">
                  <h2 className="text-3xl font-extrabold text-blue-900 mb-2 uppercase tracking-wide">
                    {p.nombreCompleto}
                  </h2>
                  
                  <div className="w-20 h-1 bg-cyan-500 mx-auto mb-4"></div>
                  
                  <p className="text-xl font-semibold text-slate-600 mb-6 uppercase tracking-wider">
                    {p.ocupacion}
                  </p>

                  {/* Logo */}
                  <div className="mb-6 flex justify-center">
                    <img 
                      src="/image.png" 
                      alt="Logo" 
                      className="h-12 w-auto object-contain"
                    />
                  </div>

                  {/* Footer con patrón */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <p className="text-sm text-slate-500 font-semibold">www.congresoTI.com</p>
                  </div>
                </div>

                {/* Patrón decorativo inferior */}
                <div className="h-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-600 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute bottom-0 left-1/4 w-16 h-16 bg-cyan-400 rounded-full translate-y-8"></div>
                    <div className="absolute bottom-4 right-8 w-12 h-12 border-4 border-cyan-300 transform rotate-45"></div>
                    <div className="absolute bottom-8 left-12 w-8 h-8 bg-blue-500"></div>
                  </div>
                </div>
              </div>

              {/* REVERSO DEL GAFETE */}
              <div 
                className="absolute top-0 left-0 w-full bg-white rounded-2xl shadow-2xl overflow-hidden backface-hidden [transform:rotateY(180deg)]"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                {/* Header con logo */}
                <div className="bg-white px-8 py-6 text-right">
                  <img 
                    src="/image.png" 
                    alt="Logo" 
                    className="h-10 w-auto object-contain ml-auto"
                  />
                </div>

                {/* Contenido principal */}
                <div className="px-8 py-6">
                  {/* Código QR */}
                  <div className="mb-6 flex justify-center">
                    <div className="p-4 bg-white border-4 border-cyan-500 rounded-lg">
                      <img 
                        src={qrCodeUrl}
                        alt="QR Code"
                        className="w-32 h-32"
                      />
                    </div>
                  </div>

                  {/* Nombre */}
                  <h2 className="text-3xl font-extrabold text-blue-900 mb-2 uppercase">
                    {p.nombreCompleto}
                  </h2>

                  {/* Email */}
                  <p className="text-lg text-slate-600 mb-6">
                    {p.email}
                  </p>

                  {/* Ocupación */}
                  <p className="text-xl font-semibold text-blue-800 mb-8 uppercase tracking-wide">
                    {p.ocupacion}
                  </p>

                  {/* Información adicional */}
                  <div className="space-y-4 border-t border-slate-200 pt-6">
                    <div className="bg-cyan-50 px-4 py-3 rounded-lg">
                      <p className="text-xs text-cyan-700 font-bold uppercase mb-1">ID Participante</p>
                      <p className="text-sm font-mono font-semibold text-slate-800">#{p.id}</p>
                    </div>

                    {/* Redes sociales */}
                    <div className="space-y-2">
                      {p.twitter && (
                        <div className="flex items-center gap-3 px-2">
                          <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm">@</span>
                          </div>
                          <span className="text-slate-700 font-semibold">{p.twitter}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer con patrón */}
                <div className="h-32 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-600 relative overflow-hidden mt-6">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-400 rounded-full -translate-x-12 translate-y-12"></div>
                    <div className="absolute top-4 right-8 w-16 h-16 border-4 border-cyan-300 transform rotate-45"></div>
                    <div className="absolute top-8 left-1/3 w-12 h-12 bg-blue-500"></div>
                    <div className="absolute bottom-4 right-1/4 w-20 h-20 border-4 border-cyan-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="mt-12 text-center print:hidden space-x-4">
          <button 
            onClick={() => nav('/participantes')} 
            className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 transition-all shadow-lg hover:shadow-xl"
          >
            ← Volver a Participantes
          </button>
          <button 
            onClick={() => window.print()} 
            className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            🖨️ Imprimir Gafete
          </button>
        </div>
      </div>

      <style jsx>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .perspective-1000, .perspective-1000 * {
            visibility: visible;
          }
          .perspective-1000 {
            position: absolute;
            left: 0;
            top: 0;
          }
        }
      `}</style>
    </section>
  )
}
