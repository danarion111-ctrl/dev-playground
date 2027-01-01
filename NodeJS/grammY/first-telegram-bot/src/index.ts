import 'dotenv/config'
import { Bot } from 'grammy'

const token = process.env.BOT_TOKEN

if (!token) {
    throw new Error('BOT_TOKEN is not defined')
}

const bot = new Bot(token)