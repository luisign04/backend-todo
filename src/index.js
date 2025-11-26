import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();

// CREATE
app.post("/todos", async (req, res) => {
  const todo = await prisma.todo.create({ data: req.body });
  res.json(todo);
});

// READ LIST + FILTERS
app.get("/todos", async (req, res) => {
  const { q, tag } = req.query;

  const todos = await prisma.todo.findMany({
    where: {
      AND: [
        q ? { title: { contains: q } } : {},
        tag ? { tag } : {},
      ],
    },
    orderBy: { createdAt: "desc" },
  });

  res.json(todos);
});

// READ ONE
app.get("/todos/:id", async (req, res) => {
  const todo = await prisma.todo.findUnique({
    where: { id: Number(req.params.id) },
  });
  res.json(todo);
});

// UPDATE
app.put("/todos/:id", async (req, res) => {
  const todo = await prisma.todo.update({
    where: { id: Number(req.params.id) },
    data: req.body,
  });
  res.json(todo);
});

// DELETE
app.delete("/todos/:id", async (req, res) => {
  await prisma.todo.delete({
    where: { id: Number(req.params.id) },
  });
  res.json({ deleted: true });
});

app.listen(3000, () => console.log("🔥 API rodando na porta 3000"));
