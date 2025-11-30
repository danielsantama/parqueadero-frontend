import React, { useState, useEffect } from 'react';
import { registerUser, fetchAllUsers, updateUser, deleteUser } from '../../servicios/Api';
import '../../estilos/UserManagement.css';

const UserManagementScreen = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 1
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await fetchAllUsers();
      setUsers(data.usuarios || data || []);
    } catch (err) {
      console.error('Error al cargar usuarios:', err);
      setMessage('❌ Error al cargar usuarios');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Convertir a número si es el campo rol
    const processedValue = name === 'rol' ? parseInt(value, 10) : value;
    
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
      if (editingUser) {
        await updateUser(editingUser.id_usuario || editingUser.id, formData);
        setMessage('✔️ Usuario actualizado exitosamente');
      } else {
        await registerUser(formData);
        setMessage('✔️ Usuario registrado exitosamente');
      }

      setFormData({ nombre: '', email: '', password: '', rol: 1 });
      setShowForm(false);
      setEditingUser(null);
      loadUsers();
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      nombre: user.nombre,
      email: user.email,
      password: '',
      rol: user.id_rol
    });
    setShowForm(true);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('¿Está seguro de eliminar este usuario?')) return;

    try {
      await deleteUser(userId);
      setMessage('✔️ Usuario eliminado exitosamente');
      loadUsers();
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
    setFormData({ nombre: '', email: '', password: '', rol: 1 });
  };

  // Función auxiliar para obtener el nombre del rol
  const getRoleName = (rol) => {
    if (typeof rol === 'string') return rol;
    if (typeof rol === 'object' && rol !== null) {
      return rol.nombre_rol;
    }
    return 'cliente';
  };

  // Función auxiliar para obtener el ID del usuario
  const getUserId = (user) => {
    return user.id_usuario || user.id;
  };

  return (
    <div className="user-management-container">
      <div className="user-management-header">
        <h2>👥 Gestión de Usuarios</h2>
        {!showForm && (
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            ➕ Nuevo Usuario
          </button>
        )}
      </div>

      {message && (
        <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      {showForm && (
        <div className="user-form-card">
          <h3>{editingUser ? 'Editar Usuario' : 'Registrar Nuevo Usuario'}</h3>
          <form onSubmit={handleSubmit} className="user-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo *</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Juan Pérez"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="usuario@ejemplo.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">
                  Contraseña {editingUser ? '(dejar vacío para mantener)' : '*'}
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Mínimo 6 caracteres"
                  required={!editingUser}
                  disabled={loading}
                  minLength="6"
                />
              </div>

              <div className="form-group">
                <label htmlFor="rol">Rol *</label>
                <select
                  id="rol"
                  name="rol"
                  value={formData.rol}
                  onChange={handleInputChange}
                  disabled={loading}
                >
                  <option value="1">Administrador</option>
                  <option value="2">Cliente</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Guardando...' : editingUser ? 'Actualizar' : 'Registrar'}
              </button>
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">No hay usuarios registrados</td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={getUserId(user)}>
                  <td>{getUserId(user)}</td>
                  <td>{user.nombre}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge badge-${getRoleName(user.rol)}`}>
                      {getRoleName(user.rol)}
                    </span>
                  </td>
                  <td className="actions">
                    <button className="btn-edit" onClick={() => handleEdit(user)}>
                      ✏️ Editar
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(getUserId(user))}>
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagementScreen;