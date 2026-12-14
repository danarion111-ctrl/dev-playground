interface Post{
    userId:number;
    id:number;
    title:string;
    body:string;
}

async function getPostsByUser(userId:number){
    const url = new URL('https://jsonplaceholder.typicode.com/posts')
    url.searchParams.set('userId' , String(userId))

    const response = await fetch(url)

    if(!response.ok){
        throw new Error(`HTTP error! Status: ${response.status}`)
    }

    const posts = await response.json() as Post[];

    console.log(`Posts of user ${userId}:`, posts);
}
getPostsByUser(2).catch((error:unknown)=> {
    if(error instanceof Error){
        console.error(error.message);
    }
})