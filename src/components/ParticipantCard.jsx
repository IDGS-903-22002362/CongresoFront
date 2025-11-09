import { Link } from 'react-router-dom'

export default function ParticipantCard({ p }) {
  return (
    <article className="flex gap-4 p-4 bg-gradient-to-br from-white to-slate-50 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-slate-100">
      <Link to={`/gafete/${p.id}`} title={`Ver gafete de ${p.nombreCompleto}`} className="flex-shrink-0">
        <img 
          className="w-24 h-24 rounded-lg object-cover border-2 border-slate-200 hover:border-purple-400 transition-colors" 
          src={p.avatar || '/image.png'} 
          alt={p.nombreCompleto} 
        />
      </Link>
      <div className="flex flex-col justify-center min-w-0">
        <h3 className="text-lg font-bold text-slate-800 truncate">{p.nombreCompleto}</h3>
        <p className="text-sm text-slate-600 mt-1">{p.ocupacion}</p>
        {p.twitter && (
          <a 
            className="text-sm text-cyan-600 hover:text-cyan-700 font-medium mt-2 inline-block" 
            href={`https://twitter.com/${p.twitter.replace('@','')}`} 
            target="_blank" 
            rel="noreferrer"
          >
            {p.twitter}
          </a>
        )}
      </div>
    </article>
  )
}
