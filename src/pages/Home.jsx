import { useNavigate } from 'react-router-dom'

export default function Home() {
  const nav = useNavigate()
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="text-center p-12 rounded-2xl bg-white/60 backdrop-blur-sm shadow-2xl max-w-2xl mx-4">
        <div className="mb-6">
          <img 
            src="/image.png" 
            alt="Logo Congreso TI" 
            className="w-32 h-32 mx-auto object-contain mb-4"
          />
        </div>
        <h2 className="text-4xl font-extrabold text-slate-800 mb-3">
          Congreso de Tecnologías de la Información
        </h2>
        <p className="text-xl text-slate-600 mb-8">Universidad Tecnológica de León</p>
        <button 
          onClick={() => nav('/participantes')} 
          className="px-8 py-4 text-lg rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
        >
          Entrar al Congreso
        </button>
      </div>
    </section>
  )
}
