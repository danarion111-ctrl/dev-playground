const url = new URL('https://jsonplaceholder.typicode.com/posts')

url.searchParams.set('user' ,'1')
url.searchParams.set('_limit' ,'5')

console.log(url.toString())