import tasks from '../data/tasks.js';
import type {
    OutgoingHttpHeaders,
    ServerResponse
} from 'node:http'
import http from "node:http";

const server =  http.createServer(async (req,res)=> {
    const url = new URL(req.url ?? '/tasks' , 'http://localhost');
    const method = req.method
    const pathname = url.pathname;
    const parts = pathname.split('/')
    const taskId = Number(parts[2]);

    function sendMessage(res:ServerResponse , statusCode:number , message:string|object ,extraHeaders?:OutgoingHttpHeaders ):void  {
        res.writeHead(statusCode ,{'Content-Type':'application/json; charset=utf-8' ,
            ...extraHeaders
        })
        res.end(JSON.stringify(message))

    }

    if(pathname === '/tasks'){
        if(method === 'GET'){
            sendMessage(res,200, tasks);
            return;
        }if (method === 'POST'){
            let body = ''
            for await (const chunk of req){
                body += chunk;
            }
            try{
                const data = JSON.parse(body);

                if(typeof data.title !== 'string' || !data.title ) {
                    sendMessage(res , 400 , {message:'Title must be a non-empty string'})
                    return;
                }
                    const newTask = {
                        id: tasks.length + 1,
                        title: data.title,
                        completed: Boolean(data.completed),
                    }

                    tasks.push(newTask);
                    sendMessage(res , 201, newTask);
                    return

            }catch {
                sendMessage(res , 400 , {message:'Invalid data'})
                return;
            }
        }
        sendMessage(res,405, {message:'Method Not Allowed'} , {Allow: 'GET, POST'})
        return;
    }

    if(parts[1] === 'tasks' && parts[2] && parts.length === 3){
        if(method === 'GET'){
            const task = tasks.find(t=>t.id === taskId);

            if(!task){
                sendMessage(res , 404 , {message:'404 Task is Not Found'})
                return;
            }
            sendMessage(res , 200 , task)
            return;
        }
            if(method === 'PATCH'){
                const task = tasks.find(t=>t.id === taskId);

                if(!task){
                    sendMessage(res , 404 , {message:'404 Task is Not Found'})
                    return;
                }
                let body = ''
                for await (const chunk of req){
                    body += chunk;
                }
                try{
                    const data = JSON.parse(body);
                    if(data.title !== undefined) {
                        if (typeof data.title !== 'string' || !data.title.trim()) {
                            sendMessage(res, 400, {message: 'Title must be a non-empty string'})
                            return;
                        }
                        task.title = data.title;
                    }
                    if(data.completed !== undefined){
                        if(typeof  data.completed !== 'boolean'){
                            sendMessage(res , 400 , {message:'Completed must be a boolean '})
                            return;
                        }
                        task.completed = data.completed;
                    }
                    if(data.title === undefined && data.completed === undefined){
                        sendMessage(res ,400 ,{message:'At least one field (title or completed) required'})
                        return
                    }
                    sendMessage(res , 200 , task);
                    return
                }catch {
                    sendMessage(res , 400 , {message:'Invalid JSON'})
                    return;
                }
            }
        sendMessage(res,405, {message:'Method Not Allowed'} , {Allow: 'GET , PATCH'})
        return;
    }
    sendMessage(res , 404 , {message:'404 Not Found'})

})


server.listen(3000, () => {
    console.log('Server started on port 3000');
})