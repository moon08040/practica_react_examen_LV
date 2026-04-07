export interface Estudiante {
  id: number;
  nombre: string;
  carrera: string;
  promedio: number;
}
interface TablaProps {
  estudiantes: Estudiante[];
  onEliminar: (id: number) => void;
}

export default function TablaEstudiantes({ estudiantes, onEliminar }: TablaProps) {
  return (
    <table className="table table-striped table-hover mt-4">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Carrera</th>
          <th>Promedio</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {estudiantes.map((st) => (
          <tr key={st.id}>
            <td>{st.id}</td>
            <td>{st.nombre}</td>
            <td>{st.carrera}</td>
            <td>
              <span className={`badge ${st.promedio >= 8 ? 'bg-success' : 'bg-danger'}`}>
                {st.promedio}
              </span>
            </td>
            <td>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onEliminar(st.id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}