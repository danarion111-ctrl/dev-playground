import {readFile} from 'node:fs/promises';

async function readReport() {
    try{
        const data = await readFile('report.txt', 'utf8');
        console.log(data);
    }catch(error){
        if(error instanceof Error){
        console.log(error.message);
    }
    }
}
readReport()