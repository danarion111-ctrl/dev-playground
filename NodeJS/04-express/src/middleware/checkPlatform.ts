import express from "express";
import type { Request, Response , NextFunction , RequestHandler } from 'express';

export const checkPlatform:RequestHandler = (req:Request, res:Response ,next:NextFunction) => {
    const platform = req.get('x-app-platform');

    if(!platform){
        res.status(404).json({
            message:'Platform header is required'
        })
        return;
    }
    next()
}