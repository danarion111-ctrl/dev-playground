import { Router , type Request , type Response} from 'express';

type Task = {
    id: number;
    title: string;
    completed: boolean;
};

const tasks: Task[] = [
    {
        id: 1,
        title: 'Learn Node.js',
        completed: true
    },
    {
        id: 2,
        title: 'Learn Express',
        completed: false
    },
    {
        id: 3,
        title: 'Build REST API',
        completed: false
    }
];

const router = Router();

router.get('/tasks' , (req:Request, res:Response) => {
    res.json(tasks);
})
router.get('/tasks/:id' , (req:Request, res:Response) => {
    const id = Number(req.params.id);

    if(!Number.isInteger(id)){
        return  res.status(400).json({message: 'Incorrect ID'})
    }

    const needleTask = tasks.find((task) => task.id === id);

    if(!needleTask){
        return  res.status(404).json({message: 'Not Found'})
    }

    return  res.json(needleTask);
})

export default router;