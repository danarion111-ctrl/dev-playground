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

                if(!data.title || typeof data.title !== 'string'){
                    sendMessage(res , 400 , {message:'Title is required'})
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

    const parts = pathname.split('/')
    if(parts[1] === 'tasks' && parts[2] && parts.length === 3){
        if(method !== 'GET'){
            sendMessage(res,405, {message:'Method Not Allowed'} , {Allow: 'GET'})
            return;
        }
        const taskId = Number(parts[2]);
        const task = tasks.find(t=>t.id === taskId);

        if(!task){
            sendMessage(res , 404 , {message:'404 Task is Not Found'})
            return;
        }
        sendMessage(res , 200 , task)
        return;
    }

    sendMessage(res , 404 , {message:'404 Not Found'})

})


server.listen(3000, () => {
    console.log('Server started on port 3000');
})