import express from 'express';
import {checkPlatform} from "./middleware/checkPlatform";
import type {Response , Request} from "express";

const app = express();
app.get('/api/health' , checkPlatform , (_req:Request, res:Response) => {
res.status(200).json({status:"OK"});
});

export default app;