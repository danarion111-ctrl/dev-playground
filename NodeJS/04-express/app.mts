import projectsRoutes from "./routes/projects.routes.mjs";
import tasksRoutes from "./routes/tasks.routes.mjs";
import {apiRouter} from "./src/routes/api.routes.mjs";
import {requestLogger} from "./src/middleware/requestLogger.js";
import {adminRouter} from "./src/routes/admin.routes.mjs";
import {attachRequestTime} from "./src/middleware/attachRequestTime";
import {errorHandler} from "./src/middleware/errorHandler.mjs";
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

app.use(attachRequestTime)
app.use(requestLogger)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))

app.use('/admin', adminRouter)
app.use('/api', apiRouter);
app.use("/projects", projectsRoutes);
app.use("/tasks", tasksRoutes);

app.use(errorHandler)

export default app;