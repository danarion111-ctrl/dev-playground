import {readFile} from 'node:fs';

function readUsers() {
    readFile('users.txt', 'utf8', (err, data) => {
        if (err) {
            return console.log(err);
        }
        console.log(data);
    })
}
readUsers()