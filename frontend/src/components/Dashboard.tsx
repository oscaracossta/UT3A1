import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/index';

interface itemtype {
  id?: number
  nombre: string
  marca: string
  tipo: string
  precio: number
}

const itemInitialState: itemtype = {
  nombre: '',
  marca: '',
  tipo: '',
  precio: 0
}

const Dashboard = () => {
  const [item, setItem] = useState<itemtype>(itemInitialState);
  const [tableData, setTableData] = useState<itemtype[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Obtener datos del usuario para permisos
  const userData = useSelector((state: RootState) => state.authenticator);
  const canDelete = userData.userRol === 'admin' || userData.userRol === 'administrador';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setItem(prev => ({
      ...prev,
      [name]: name === 'precio' ? Number(value) : value
    }));
  };

  const loadData = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/coleccion");
      const data = await response.json();
      if (data.success) {
        setTableData(data.data);
      }
    } catch (error) {
      console.error('Error cargando datos:', error);
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este registro?')) {
      return;
    }

    try {
      const url = `http://localhost:3001/deleteItem?id=${id}`;
      console.log('Eliminando con URL:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      console.log('Respuesta del backend:', data);
      
      if (data > 0) {
        alert('Registro eliminado correctamente');
        loadData();
      } else {
        alert('Error al eliminar el registro (affectedRows: ' + data + ')');
      }
    } catch (error) {
      console.error('Error eliminando registro:', error);
      alert('Error de conexión al eliminar');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    if (!item.nombre || !item.marca || !item.tipo || item.precio <= 0) {
      alert('Por favor, complete todos los campos correctamente');
      setLoading(false);
      return;
    }

    try {
      const url = `http://localhost:3001/addItem?nombre=${encodeURIComponent(item.nombre)}&marca=${encodeURIComponent(item.marca)}&tipo=${encodeURIComponent(item.tipo)}&precio=${item.precio}`;
      console.log('Insertando con URL:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      console.log('Respuesta del backend:', data);
      
      if (data > 0) {
        alert('Datos guardados con éxito');
        setItem(itemInitialState);
        loadData();
      } else {
        alert('Error al insertar datos en la base de datos (affectedRows: ' + data + ')');
      }
    } catch (error) {
      console.error('Error de conexión con el servidor:', error);
      alert('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Rol actual: <strong>{userData.userRol}</strong> | 
        Permisos: {canDelete ? 'Administrador (puede eliminar)' : 'Usuario (solo lectura)'}
      </Typography>
      
      <Grid container spacing={3}>
        {/* Formulario */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Agregar Nuevo Item
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Nombre"
                name="nombre"
                value={item.nombre}
                onChange={handleInputChange}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Marca"
                name="marca"
                value={item.marca}
                onChange={handleInputChange}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Tipo"
                name="tipo"
                value={item.tipo}
                onChange={handleInputChange}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Precio"
                name="precio"
                type="number"
                value={item.precio}
                onChange={handleInputChange}
                margin="normal"
                required
              />
              <Button 
                type="submit" 
                variant="contained" 
                sx={{ mt: 2 }}
                fullWidth
                disabled={loading}
              >
                {loading ? 'Insertando...' : '+ INSERTAR DATOS'}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Tabla */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tabla de Items ({tableData.length})
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Marca</TableCell>
                    <TableCell>Tipo</TableCell>
                    <TableCell>Precio</TableCell>
                    {canDelete && <TableCell>Acciones</TableCell>}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.length > 0 ? (
                    tableData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.nombre}</TableCell>
                        <TableCell>{item.marca}</TableCell>
                        <TableCell>{item.tipo}</TableCell>
                        <TableCell>${item.precio}</TableCell>
                        {canDelete && (
                          <TableCell>
                            <IconButton 
                              color="error" 
                              onClick={() => handleDelete(item.id!)}
                              title="Eliminar registro"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={canDelete ? 6 : 5} align="center">
                        No hay datos
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;