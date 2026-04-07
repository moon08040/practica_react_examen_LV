import { useState } from 'react';
import Navbar from './components/Navbar';
import TablaEstudiantes from './components/TablaEstudiantes';
import type { Estudiante } from './components/TablaEstudiantes';
import ModalConfirm from './components/ModalConfirm';

const datosIniciales: Estudiante[] = [
  { id: 1, nombre: 'Juan Pérez', carrera: 'Ingeniería de Software', promedio: 9.5 },
  { id: 2, nombre: 'Ana Gómez', carrera: 'Sistemas', promedio: 7.2 },
  { id: 3, nombre: 'Luis Martínez', carrera: 'Informática', promedio: 8.8 }
];

function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(datosIniciales);
  const [seccion, setSeccion] = useState('Estudiantes');
  
  // Estados para el Modal
  const [modalVisible, setModalVisible] = useState(false);
  const [estudianteAEliminar, setEstudianteAEliminar] = useState<number | null>(null);

  const pedirEliminar = (id: number) => {
    setEstudianteAEliminar(id);
    setModalVisible(true);
  };

  const confirmarEliminar = () => {
    setEstudiantes((prev) => prev.filter((e) => e.id !== estudianteAEliminar));
    setModalVisible(false);
  };

  const estudianteNombre = estudiantes.find(e => e.id === estudianteAEliminar)?.nombre;

  return (
    <div>
      <Navbar seccionActiva={seccion} onNavegar={setSeccion} />
      
      <div className="container mt-4">
        <h2>Sección: {seccion}</h2>
        {seccion === 'Estudiantes' ? (
          <TablaEstudiantes estudiantes={estudiantes} onEliminar={pedirEliminar} />
        ) : (
          <p>Contenido de la sección {seccion} en construcción...</p>
        )}
      </div>

      <ModalConfirm
        visible={modalVisible}
        nombre={estudianteNombre}
        onConfirmar={confirmarEliminar}
        onCancelar={() => setModalVisible(false)}
      />
    </div>
  );
}

export default App;