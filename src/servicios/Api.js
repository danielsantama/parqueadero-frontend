const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Función auxiliar para obtener el token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Función auxiliar para obtener el usuario
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch (error) {
    console.error('Error al parsear usuario:', error);
    return null;
  }
};

// Función auxiliar para manejar errores (ACTUALIZADA)
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Error ${response.status}: ${response.statusText}`);
  }

  // Si la respuesta es 204 No Content o está vacía, retornar objeto vacío
  const contentType = response.headers.get('content-type');
  if (response.status === 204 || !contentType || !contentType.includes('application/json')) {
    return { success: true, message: 'Operación exitosa' };
  }

  // Intentar parsear JSON, si falla retornar objeto vacío
  try {
    return await response.json();
  } catch (error) {
    console.warn('Respuesta sin JSON válido:', error);
    return { success: true, message: 'Operación exitosa' };
  }
};

// ==================== AUTENTICACIÓN ====================
export const loginUser = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return handleResponse(response);
};

export const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// ==================== USUARIOS ====================

// Registrar nuevo usuario
export const registerUser = async (userData) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/usuario`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  });
  return handleResponse(response);
};

// Obtener todos los usuarios
export const fetchAllUsers = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/usuario`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Obtener perfil del usuario actual
export const fetchUserProfile = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/usuario/profile`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Actualizar usuario
export const updateUser = async (userId, userData) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/usuario/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  });
  return handleResponse(response);
};

// Eliminar usuario
export const deleteUser = async (userId) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/usuario/${userId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// ==================== CELDAS ====================

// Obtener todas las celdas
export const fetchAllCells = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/celda`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Registrar nueva celda
export const registerCell = async (cellData) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/celda`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(cellData)
  });
  return handleResponse(response);
};

// Actualizar estado de celda
export const updateCellStatus = async (cellId, status) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/celda/${cellId}/estado`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ id_estado: parseInt(status) })
  });
  return handleResponse(response);
};

// Obtener celdas disponibles
export const fetchAvailableCells = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/celda/available`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Eliminar celda
export const deleteCell = async (cellId) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/celda/${cellId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// ==================== VEHÍCULOS ====================

// Verificar estado del vehículo (placa, mensualidad, etc.)
export const checkVehicleStatus = async (licensePlate) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/vehiculo/${licensePlate}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Registrar entrada de vehículo
export const registerVehicleEntry = async (vehicleData) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/movimiento/entrada`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(vehicleData)
  });
  return handleResponse(response);
};

// Obtener lista de vehículos activos
export const fetchActivevehiculo = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/vehiculo`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Obtener lista de movimientos pendientes
export const obtenerMovimientosPendientes = async () => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/vehiculo/movimientos/pendientes`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Registrar salida de vehículo
export const registerVehicleExit = async (placa) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/movimiento/salida`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ placa })
  });
  return handleResponse(response);
};

// ==================== REPORTES ====================

// Generar reporte de movimientos
export const generateReport = async (startDate, endDate) => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/reporte?fechaInicio=${startDate}&fechaFin=${endDate}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

// Exportar reporte en PDF o CSV
export const exportReport = async (startDate, endDate, format) => {
  const token = getAuthToken();
  const response = await fetch(
    `${API_BASE_URL}/reporte/export?format=${format}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ startDate, endDate })
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error al exportar');
  }

  // Descargar el archivo
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `reporte-movimientos.${format}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};