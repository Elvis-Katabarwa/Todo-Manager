import express from "express";
import { Todo } from "../DB_Config/schemas.js";

const router = express.Router();

router.get("/getTodos", async (_req, res) => {
  try {
    const todos = await Todo.find();

    res.status(200).json({
      success: true,
      message: "Todos were fetched successfully.",
      data: todos,
    });
  } catch (error) {
    console.log(`There was error: ${error.message}`);
    res.status(error.status || 500).json({ error: "Failed to fetch data." });
  }
});

router.post("/createTodos", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Enter valid title and description." });
    }

    const todos = await Todo.create({
      title,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Todos were fetched successfully.",
      data: todos,
    });
  } catch (error) {
    console.log(`There was error: ${error.message}`);
    res.status(error.status || 500).json({ error: "Failed to fetch data." });
  }
});
router.put("/updateTodo/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { returnDocument: "after" },
    );

    if (!updatedTodo) {
      return res
        .status(404)
        .json({ message: "Todo was not found. Please try again." });
    }
    res.status(200).json({
      success: true,
      message: "The todo was updated successfully.",
      data: updatedTodo,
    });
  } catch (error) {
    console.log(`There was error: ${error.message}`);
    res.status(error.status || 500).json({ error: "Failed to fetch data." });
  }
});
router.delete("/deleteTodo/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res
        .status(404)
        .json({ message: "Todo was not found. Please try again." });
    }
    res.status(204).json({
      success: true,
      message: "The todo was deleted successfully.",
    });
  } catch (error) {
    console.log(`There was error: ${error.message}`);
    res
      .status(error.status || 500)
      .json({ success: false, message: "Failed to delete the todo." });
  }
});

export default router;
