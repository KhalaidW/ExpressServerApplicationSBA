//imports
import express from "express";
import todoRoutes from "./Routes/todoRoutes.js";
import { logReq, glodalErr } from "./Middleware/middlewares.js";

// Setups
const app = express();
const PORT = 2999;

// Middleware
app.use(express.json()); // Parses the req body so we can use it
app.use(logReq);

// Routes
app.get("/api/todos", todoRoutes);

// Global Err Handling Middleware
app.use(glodalErr)

// Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`);
})
