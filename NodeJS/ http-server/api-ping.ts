import { ServerResponse} from 'node:http'
import http from 'node:http'
const server = http.createServer((req, res) => {
    const method:string|undefined = req.method
    const url = new URL(req.url ?? '/' , 'http://localhost')
    const path:string = url.pathname

    function sendMessage(res:ServerResponse ,statusCode:number , message:string|object ):void {
        res.writeHead(statusCode,{ 'Content-Type': 'application/json; charset=utf-8' ,
        })
        res.end(JSON.stringify(message))
    }

    function sendText(res:ServerResponse ,statusCode:number , message:string ):void {
        res.writeHead(statusCode,{ 'Content-Type': 'text/plain; charset=utf-8' ,
        })
        res.end(message)
    }

    if(path === '/ping'){
        if(method !== 'GET' && method !== 'POST'){
            sendText(res , 405 , 'Method Not Allowed');
            return;
        }
        if(method === 'GET'){
        sendText(res , 200 , "pong")
        return;
        }else {
            sendMessage(res, 201, {
                "message": "Pong!",
                "method": "POST"
            })
            return;
        }


    }

sendText(res , 404 , 'Not Found');
})


server.listen(3000 , () => {
    console.log('Server running on port 3000')
})