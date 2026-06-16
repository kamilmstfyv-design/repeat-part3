const express = require("express");
const app = express();
app.use(express.json());

app.use(requestLogger);

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true,
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];

app.get("/", (req, res) => {
  res.send("<h1>Hello World!</h1>");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.get("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const note = notes.find((note) => note.id === id);

  if (note) {
    res.json(note);
  } else {
    res.status(404).end();
  }
});

app.delete("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  notes = notes.filter((note) => note.id !== id);

  res.status(204).end();
});

app.post("/api/notes", (req, res) => {
  const body = req.body;

  if (!body.content) {
    return res.status(400).json({
      error: "content cannot be empty",
    });
  }
  const newNote = {
    id: String(Math.floor(Math.random() * 10000)),
    content: body.content,
    important: body.important || false,
  };
  notes = notes.concat(newNote);
  console.log(newNote);
  res.json(newNote);
});

function requestLogger(req, res, next) {
  console.log("Method", req.method);
  console.log("Path", req.path);
  console.log("content", req.body);

  next();
}

const unknownEndpoint = (req, res) => {
  res.status(404).json({
    error: "unknown endpoint",
  });
};

app.use(unknownEndpoint);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
