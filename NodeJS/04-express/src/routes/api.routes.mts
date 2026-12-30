import express, {type Request , type Response} from "express";
import {checkPlatform} from "../middleware/checkPlatform";
export const apiRouter = express.Router();

apiRouter.get('/status' , (_req:Request, res:Response) => {
    res.status(200).json({ status:"OK" });
})
apiRouter.get('/health' , checkPlatform , (_req:Request, res:Response) => {
    res.status(200).json({ ok:true });
})

