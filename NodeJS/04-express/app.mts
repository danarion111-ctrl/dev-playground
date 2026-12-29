import projectsRoutes from "./routes/projects.routes.mjs";
import tasksRoutes from "./routes/tasks.routes.mjs";
import {apiRouter} from "./src/routes/api.routes.mjs";
import {requestLogger} from "./src/middleware/requestLogger";
import express from "express";
import type{Request , Response , NextFunction} from "express";

const app = express();

app.use((req:Request, res:Response , next:NextFunction) => {
    console.log('Middleware 1')
    next()
})
app.use((req:Request, res:Response , next:NextFunction) => {
    console.log('Middleware 2')
    next()
})

app.use(requestLogger)
app.use('/api', apiRouter);
app.use("/projects", projectsRoutes);
app.use("/tasks", tasksRoutes);

export default app;