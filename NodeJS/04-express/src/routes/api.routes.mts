import express, {type Request , type Response} from "express";

export const apiRouter = express.Router();

apiRouter.get('/status' , (req:Request, res:Response) => {
    res.status(200).json({status:"OK"});
})

