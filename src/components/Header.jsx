import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const loc = useLocation()
  const linkClass = (isActive) => 
    `ml-4 font-semibold transition-colors ${
      isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
    }`
  
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 shadow-lg">
      <div className="flex items-center gap-4">
        <img 
          src="/image.png" 
          alt="Logo Congreso TI" 
          className="w-14 h-14 object-contain"
        />
        <div>
          <h1 className="text-xl font-bold text-slate-800">Congreso TI - UTL</h1>
          <small className="text-slate-600">Registro de Participantes</small>
        </div>
      </div>
      <nav className="flex items-center">
        <Link className={linkClass(loc.pathname === '/')} to="/">Inicio</Link>
        <Link className={linkClass(loc.pathname.startsWith('/participantes'))} to="/participantes">Participantes</Link>
        <Link className={linkClass(loc.pathname === '/registro')} to="/registro">Registro</Link>
      </nav>
    </header>
  )
}
