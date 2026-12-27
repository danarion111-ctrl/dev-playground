import { Router , type Request , type Response} from 'express';

type Project = {
    id: number;
    name: string;
    description: string;
};

const projects: Project[] = [
    {
        id:1 ,
        name:'Dan',
        description:'Simple guy'
    },
    {
        id:2,
        name:'Alex',
        description:'My name is Alex'
    },
    {
        id:3,
        name:'Saul Goodman',
        description:'I know a guy who know a guy'
    }
]

const router = Router();

router.get('/projects' , (_req:Request, res:Response) => {
    res.json(projects);
})
router.get('/projects/:projectId' , (req:Request, res:Response) => {
    const id = Number(req.params.projectId);
    if(!Number.isInteger(id)){
        return res.status(400).json({
            message: 'Incorrect ID'
        });
    }
    const needleTask = projects.find((project) => project.id === id);
    if(!needleTask){
        return  res.status(404).json({message: 'Not Found'});
    }

    return res.json(needleTask);
})

export default router;