let appName = process.env.APP_NAME ?? 'Not specified'
let appVersion = process.env.APP_VERSION ?? 'Not specified'

console.log(`App Name: ${appName}`)
console.log(`App Version: ${appVersion}`)

//example: APP_NAME=TaskManager APP_VERSION=1.0 node runtime-info.ts
//another example: APP_NAME=TaskManager node runtime-info.ts