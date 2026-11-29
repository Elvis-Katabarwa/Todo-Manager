import express from "express";
// import cors from "cors";
import dotenv from "dotenv";
import todoRoutes from "./Routes/todo_routes.js";
import { connectDB } from "./DB_Config/mongoDB_Config.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//   }),
// );

app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("This is home page");
// });
app.use("/api/v1", todoRoutes);
app.use((err, _req, res, _next) => {
  res.status(err.status || 500).json({ message: "Internal server error." });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`App server is up and running on Port: ${PORT}`);
  });
});
