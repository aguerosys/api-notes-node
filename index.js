const http = require('http'); // modulos de node.js
const cors = require('cors')

// import http from 'http' // modulos de ecmascript 6

const express = require('express');

let notes = [
  {
    id: 1,
    content: 'HTML es fácil',
    date: '2024-06-10T17:30:31.098Z',
    important: true
  },
  {
    id: 2,
    content: 'Aprendiendo node y react',
    date: '2024-06-10T18:39:34.091Z',
    important: false
  }
]


/* const app = http.createServer((request, response) => {
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(notes))
}) */

const app = express()

app.use(cors()) // habilitar cors para todas las rutas
app.use(express.json())

app.get('/', (request, response) => {
    response.send('<h1>Hola Mundo</h1>')
})

app.get('/api/notes', (request, response) => {
    response.json(notes)
})

app.get('/api/notes/:id', (request, response) => {
    const id = Number(request.params.id)
    const note = notes.find(note => note.id === id)
    if (note) {
        response.json(note)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/notes/:id', (request, response) => {
    const id = Number(request.params.id)
    notes = notes.filter(note => note.id !== id)
    response.status(204).end()
})

app.post('/api/notes', (request, response) => {
    const note = request.body

    const ids = notes.map(note => note.id)
    const maxId = Math.max(...ids)

    const newNote = {
        id: maxId + 1,
        content: note.content,
        important: note.important || false,
        date: new Date().toISOString()
    }
    notes = [...notes, newNote]
    response.json(newNote)
})


const PORT = 3001
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
