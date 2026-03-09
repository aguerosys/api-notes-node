const express = require('express')
const cors = require('cors')
const config = require('./config/config')
const notesRoutes = require('./routes/notesRoutes')

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Rutas
app.get(`${config.API_PREFIX}/`, (request, response) => {
  response.send('<h1>Hola Mundo</h1>')
})

app.use(`${config.API_PREFIX}/notes`, notesRoutes)

// Manejo de errores 404
app.use((request, response) => {
  response.status(404).json({ error: 'Ruta no encontrada' })
})

// Manejo de errores global
app.use((error, request, response, next) => {
  console.error('Error:', error)
  response.status(500).json({ error: 'Error interno del servidor' })
})

module.exports = app