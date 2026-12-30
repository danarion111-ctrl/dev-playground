import {Router} from "express";
import type {Request ,Response , NextFunction} from "express";

export const adminRouter = Router();

adminRouter.use((req:Request , res:Response , next:NextFunction) => {
    const isAdmin = req.get("x-admin");

    if(!isAdmin){
        res.status(401).json({status:"Unauthorized: x-admin header is required"});
        return
    }
    next()
})

adminRouter.get('/stats' , (_req:Request , res:Response)=>{
    res.status(200).json({usersCount: 150, activeTasks: 42});
})

adminRouter.get('/users' , (_req:Request , res:Response)=>{
    res.status(200).json([
        { id: 1, name: "Dan", role: "admin" },
        { id: 2, name: "Alex", role: "user" },
    ]);
})