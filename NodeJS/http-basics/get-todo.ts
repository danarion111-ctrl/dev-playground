async function main() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    console.log(`Status: ${response.status}`);
    console.log(`Successful: ${response.ok}`)

    if(!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
    }

    const data = await response.json();

    console.log('Data:' , data)

}

main().catch(console.error);
