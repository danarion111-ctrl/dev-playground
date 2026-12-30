import type { Request, Response, NextFunction } from 'express'

export const requireApiKey = (req:Request, res:Response , next:NextFunction) => {
    const apiKey = req.get('x-api-key');

    if(!apiKey || apiKey !== 'junior-demo-key'){
        res.status(401).json({message:'Unauthorized: invalid or missing API key'})
        return
    }
    next()
}