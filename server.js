const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ GameZone conectado a MongoDB Atlas"))
.catch(error => console.error("❌ Error al conectar MongoDB:", error));

const JuegoSchema = new mongoose.Schema({
    imagen: String,
    titulo: String,
    plataforma: String,
    genero: String,
    precio: Number,
    stock: Number,
    descripcion: String
});

const Juego = mongoose.model('Juego', JuegoSchema);

app.get('/', (req, res) => {
    res.send('🎮 Backend GameZone funcionando correctamente');
});

// READ
app.get('/juegos', async (req, res) => {
    const juegos = await Juego.find();
    res.json(juegos);
});

// CREATE
app.post('/juegos', async (req, res) => {
    const nuevoJuego = new Juego(req.body);
    await nuevoJuego.save();
    res.json(nuevoJuego);
});

// UPDATE
app.put('/juegos/:id', async (req, res) => {
    const juegoActualizado = await Juego.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(juegoActualizado);
});

// DELETE
app.delete('/juegos/:id', async (req, res) => {
    await Juego.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Juego eliminado correctamente" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor GameZone activo en puerto ${PORT}`);
});