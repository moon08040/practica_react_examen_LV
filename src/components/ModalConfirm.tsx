interface ModalProps {
  visible: boolean;
  nombre?: string;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export default function ModalConfirm({ visible, nombre, onConfirmar, onCancelar }: ModalProps) {
  if (!visible) return null; // No renderiza si no es visible

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }}></div>
      <div className="modal fade show d-block" style={{ zIndex: 1050 }} tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirmar Eliminación</h5>
            </div>
            <div className="modal-body">
              ¿Seguro que deseas eliminar a <strong>{nombre}</strong>?
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onCancelar}>
                Cancelar
              </button>
              <button className="btn btn-danger" onClick={onConfirmar}>
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}