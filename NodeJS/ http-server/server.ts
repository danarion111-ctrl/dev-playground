import {createServer} from 'node:http'

const server = createServer((req,res)=>{
const url = req.url ?? '/'
const method = req.method

    if(method === 'GET' && url === '/'){
        res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'
        })
        res.end('My first HTTP server!')
        return;
    }

    if(method === 'GET' && url === '/about'){
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'
        })
        res.end(JSON.stringify({
            "name": "My Server",
            "version": "1.0.0"
            }
        ))
        return;
    }

    if(method === 'GET' && url === '/health'){
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'
        })
        res.end(JSON.stringify({
            "status": "ok",
            "uptime": "Server is running"
        }))
        return;
    }

    if((method === 'POST'|| method === 'PATCH'|| method === 'DELETE' || method === 'PUT') && url === '/'){
        res.writeHead(405, {'Content-Type': 'application/json; charset=utf-8' ,
            'Allow': 'GET'
        })
        res.end(JSON.stringify({
            error:'Method Not Allowed'
        }));
        return;
    }


        res.writeHead(404, {'Content-Type': 'application/json; charset=utf-8'
        })
        res.end(JSON.stringify({
            error:'Not Found'
        }))


});

server.listen(3000 , () =>{
    console.log('Server started on port 3000')
})