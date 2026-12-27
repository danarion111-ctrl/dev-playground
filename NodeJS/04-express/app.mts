import projectsRoutes from "./routes/projects.routes.mjs";
import tasksRoutes from "./routes/tasks.routes.mjs";
import express from "express";

const app = express();

app.use("/projects", projectsRoutes);
app.use("/tasks", tasksRoutes);

export default app;