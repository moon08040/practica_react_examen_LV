import { useState } from 'react';

interface NavbarProps {
  seccionActiva: string;
  onNavegar: (seccion: string) => void;
}

export default function Navbar({ seccionActiva, onNavegar }: NavbarProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="#">App React</a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${menuAbierto ? 'show' : ''}`}>
          <ul className="navbar-nav">
            {['Estudiantes', 'Cursos', 'Reportes'].map((seccion) => (
              <li className="nav-item" key={seccion}>
                <button
                  className={`nav-link btn btn-link ${seccionActiva === seccion ? 'active' : ''}`}
                  onClick={() => onNavegar(seccion)}
                >
                  {seccion}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}