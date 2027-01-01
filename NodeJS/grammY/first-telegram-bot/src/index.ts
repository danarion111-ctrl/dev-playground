import 'dotenv/config'
import { Bot } from 'grammy'

const token = process.env.BOT_TOKEN

if (!token) {
    throw new Error('BOT_TOKEN is not defined')
}

const bot = new Bot(token)

bot.start({
    onStart: botInfo => {
        console.log(`Bot @${botInfo.username} is running...`)
    },
}).catch(error => {
    console.error("Bot failed to start:", error)
})

process.once('SIGINT', () => bot.stop())
process.once('SIGTERM', () => bot.stop())