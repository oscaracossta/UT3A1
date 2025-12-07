const express = require('express');
const cors = require('cors');
const items = require('./services/items');
const login = require('./login');

const app = express();

app.use(cors());
app.use(express.json());

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await login.getUserData(username, password);
    
    if (result.data && result.data.nombre) {
      res.json({ 
        success: true, 
        user: {
          nombre: result.data.nombre,
          rol: result.data.rol,
          username: username
        }
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Usuario o contraseña incorrectos' 
      });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

// GET items endpoint (para cargar la tabla)
app.get('/api/coleccion', async function(req, res, next) {
  try {
    const result = await items.getData(req, res);
    res.json({ success: true, data: result.data });
  } catch (err) {
    console.error(`Error while getting items `, err.message);
    res.json({ success: false, message: err.message });
  }
});

// INSERT item endpoint (FALTA ESTE)
app.get('/addItem', async function(req, res, next) {
  console.log('Parámetros para insertar:', req.query);
  try {
    const result = await items.insertData(req, res);
    res.json(result);
  } catch (err) {
    console.error(`Error while inserting items `, err.message);
    next(err);
  }
});

// DELETE item endpoint
app.get('/deleteItem', async function(req, res, next) {
  console.log('Parámetros para eliminar:', req.query);
  try {
    const result = await items.deleteData(req, res);
    res.json(result);
  } catch (err) {
    console.error(`Error while deleting items `, err.message);
    next(err);
  }
});

app.listen(3001, () => {
  console.log('Backend running on port 3001');
});