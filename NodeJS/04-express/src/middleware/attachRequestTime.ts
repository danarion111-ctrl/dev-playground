import {RequestHandler} from "express";

export const attachRequestTime:RequestHandler = (req , res , next) => {
    req.requestStartedAt = Date.now();
    next()
}