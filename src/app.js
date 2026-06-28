const express = require('express');
const tareaRoutes = require('./routes/tareaRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api', tareaRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor de TaskFlow Solutions corriendo en el puerto ${PORT}`);
});