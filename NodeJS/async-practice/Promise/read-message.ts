import {readFile} from 'node:fs/promises'

function readMessage() {
    readFile('message.txt', 'utf8')
        .then(data => console.log(data))
        .catch(error => {
            if (error instanceof Error) {
                console.log(error.message)
            }
    });
}

readMessage();