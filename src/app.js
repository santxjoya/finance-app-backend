import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)

export default app
