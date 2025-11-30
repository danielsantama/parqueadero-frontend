import React, { useState, useEffect } from 'react';
import { fetchAllCells, registerCell, updateCellStatus, deleteCell } from '../../servicios/Api';
import '../../estilos/CellManagement.css';

const CellManagementScreen = () => {
  const [cells, setCells] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    nombre_celda: '',
    id_tipo_vehiculo: 1,
    id_estado: 1
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCells();
  }, []);

  const loadCells = async () => {
    try {
      const data = await fetchAllCells();
      setCells(data.celdas || data || []);
    } catch (err) {
      console.error('Error al cargar celdas:', err);
      setMessage('❌ Error al cargar celdas');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Convertir a número si es id_estado o id_tipo_vehiculo
    const processedValue = (name === 'id_estado' || name === 'id_tipo_vehiculo') 
      ? parseInt(value, 10) 
      : value;
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: processedValue 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await registerCell(formData);
      setMessage('✔️ Celda registrada exitosamente');
      setFormData({ nombre_celda: '', id_tipo_vehiculo: 1, id_estado: 1 });
      setShowForm(false);
      loadCells();
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (cellId, newStatus) => {
    try {
      await updateCellStatus(cellId, parseInt(newStatus, 10));
      setMessage(`✔️ Estado actualizado a: ${getStatus(parseInt(newStatus, 10))}`);
      loadCells();
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  };

  const handleDelete = async (cellId) => {
    if (!window.confirm('¿Está seguro de eliminar esta celda?')) return;

    try {
      await deleteCell(cellId);
      setMessage('✔️ Celda eliminada exitosamente');
      loadCells();
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  };

  const getFilteredCells = () => {
    return cells.filter(cell => {
      const typeMatch = filterType === 'all' || cell.id_tipo_vehiculo == filterType;
      const statusMatch = filterStatus === 'all' || cell.id_estado == filterStatus;
      return typeMatch && statusMatch;
    });
  };

  const filteredCells = getFilteredCells();

  const getStatusClass = (status) => {
    const statusNum = parseInt(status, 10);
    switch (statusNum) {
      case 1: return 'status-libre';
      case 2: return 'status-ocupada';
      case 3: return 'status-mantenimiento';
      default: return '';
    }
  };

  const getStatus = (status) => {
    const statusNum = parseInt(status, 10);
    switch (statusNum) {
      case 1: return 'Libre';
      case 2: return 'Ocupada';
      case 3: return 'Mantenimiento';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="cell-management-container">
      <div className="cell-management-header">
        <h2>🅿️ Gestión de Celdas</h2>
        {!showForm && (
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            ➕ Nueva Celda
          </button>
        )}
      </div>

      {message && (
        <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {showForm && (
        <div className="cell-form-card">
          <h3>Registrar Nueva Celda</h3>
          <form onSubmit={handleSubmit} className="cell-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre_celda">Nombre de Celda *</label>
                <input
                  id="nombre_celda"
                  type="text"
                  name="nombre_celda"
                  value={formData.nombre_celda}
                  onChange={handleInputChange}
                  placeholder="Ej: A-01"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="id_tipo_vehiculo">Tipo de Vehículo *</label>
                <select
                  id="id_tipo_vehiculo"
                  name="id_tipo_vehiculo"
                  value={formData.id_tipo_vehiculo}
                  onChange={handleInputChange}
                  disabled={loading}
                >
                  <option value="1">🚗 Carro</option>
                  <option value="2">🏍️ Moto</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="id_estado">Estado Inicial *</label>
                <select
                  id="id_estado"
                  name="id_estado"
                  value={formData.id_estado}
                  onChange={handleInputChange}
                  disabled={loading}
                >
                  <option value="1">Libre</option>
                  <option value="2">Ocupada</option>
                  <option value="3">Mantenimiento</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Registrando...' : 'Registrar Celda'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ nombre_celda: '', id_tipo_vehiculo: 1, id_estado: 1 });
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="filters-section">
        <div className="filter-group">
          <label>Filtrar por Tipo:</label>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">Todos</option>
            <option value="1">🚗 Carros</option>
            <option value="2">🏍️ Motos</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Filtrar por Estado:</label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">Todos</option>
            <option value="1">Libre</option>
            <option value="2">Ocupada</option>
            <option value="3">Mantenimiento</option>
          </select>
        </div>

        <div className="stats">
          <span>Total: {filteredCells.length}</span>
          <span className="stat-libre">
            Libres: {filteredCells.filter(c => c.id_estado === 1).length}
          </span>
          <span className="stat-ocupada">
            Ocupadas: {filteredCells.filter(c => c.id_estado === 2).length}
          </span>
          <span className="stat-mantenimiento">
            Mantenimiento: {filteredCells.filter(c => c.id_estado === 3).length}
          </span>
        </div>
      </div>

      <div className="cells-grid">
        {filteredCells.length === 0 ? (
          <div className="no-data">No hay celdas registradas con los filtros seleccionados</div>
        ) : (
          filteredCells.map(cell => (
            <div key={cell.id_celda} className={`cell-card ${getStatusClass(cell.id_estado)}`}>
              <div className="cell-header">
                <h3>{cell.nombre_celda}</h3>
                <span className={`badge ${getStatusClass(cell.id_estado)}`}>
                  {getStatus(cell.id_estado)}
                </span>
              </div>
              <div className="cell-body">
                <p>
                  <strong>Tipo:</strong> {cell.id_tipo_vehiculo == 1 ? '🚗 Carro' : '🏍️ Moto'}
                </p>
              </div>
              <div className="cell-actions">
                <select
                  value={cell.id_estado}
                  onChange={(e) => handleStatusChange(cell.id_celda, e.target.value)}
                  className="status-select"
                >
                  <option value="1">Libre</option>
                  <option value="2">Ocupada</option>
                  <option value="3">Mantenimiento</option>
                </select>
                <button className="btn-delete-small" onClick={() => handleDelete(cell.id_celda)}>
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CellManagementScreen;