import express, {type Request , type Response , NextFunction} from "express";
import {checkPlatform} from "../middleware/checkPlatform";
import {requireApiKey} from "../middleware/requireApiKey.mjs";
export const apiRouter = express.Router();

apiRouter.get('/status' , (_req:Request, res:Response) => {
    res.status(200).json({ status:"OK" });
})

apiRouter.get('/health' , checkPlatform , (_req:Request, res:Response) => {
    res.status(200).json({ ok:true });
})

apiRouter.use(requireApiKey)

apiRouter.get('/profile', (_req:Request, res:Response) => {
    res.status(200).json({ message: "Access granted" });
})

apiRouter.post('/echo', (req:Request, res:Response) => {
    res.status(200).json({ received: req.body });
})

apiRouter.get('/fail' , (_req:Request, _res:Response ,next:NextFunction) => {
    next(new Error("Test error"));
})

apiRouter.get('/reports/:id' , (req:Request, res:Response , next:NextFunction) => {
    if(req.params.id === '0'){
        return next('route')
    }
    next();
},
    (req:Request, res:Response)=> {
    res.json({
        message:'Regular report',
        id:req.params.id}
    );
    }
)

apiRouter.get('/reports/:id' , (_req:Request, res:Response) => {
    res.json({
        message:'Special report'
    })
})



