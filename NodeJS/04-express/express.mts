import express , {type Request , type Response} from 'express';

const app = express();
const PORT = 3000

app.get('/', (_req:Request, res:Response) => {
    res.send('Express server is running!');
})

app.get('/health' , (_req:Request, res:Response) => {
    res.status(200).json({
        status: 'ok'
    })
})

app.get('/about' , (_req:Request, res:Response) => {
    res.status(200).json({
        "application": "Express Intro",
        "version": "1.0.0"
    })
})

app.post('/tasks' , (_req:Request, res:Response) => {
    res.status(201).json({
        message:'Task endpoint received a POST request'
    })
})

app.post('/messages' , (_req:Request, res:Response) => {
    res.status(201).json({
        "message": "Message received"
    })
})

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})