const express = require("express");
const app = express();
// Establecemos como middleware el parser de JSON
app.use(express.json());
app.use(express.text());

let notes = [
  {
    id: 1,
    content: "HTML is easy",
    important: true,
  },
  {
    id: 2,
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: 3,
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];

app.get("/", (request, response) => {
  response.send("<h1>Hello World!</h1>");
});

app.get("/api/notes", (request, response) => {
  response.json(notes);
});

app.get("/api/clientes", (request, response) => {
  response.json(["Juan", "Maria", "Paco"]);
});

app.get("/api/notes/:id", (request, response) => {
  const id = parseInt(request.params.id);
  // console.log('/api/notes/:id --->', id)

  const note = notes.find((note) => note.id === id);
  // console.log("Nota recuperada:", JSON.stringify(note));
  // note != undefined
  if (note) {
    response.json(note);
  } else {
    response.status(404).end();
  }
});

app.delete('/api/notes/:id', 
  (request, response) => {
  const id = Number(request.params.id)

  notes = notes.filter(note => note.id !== id)

  response.status(204).end()
})

app.post('/api/notes', (request, response) => {
  const note = request.body;
 
  console.log(note);

  response.json(note);
})

app.get("/{*splat}", (request, response) => {
  response.send("<h1>Buenos días</h1>");
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
