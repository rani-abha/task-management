import express from 'express'
import mongoose from 'mongoose'

import cors from 'cors'
import logger from './logger'
import morgan from 'morgan'
import bodyParser from 'body-parser'
import rateLimit from 'express-rate-limit'
import authRoutes from './routes/authRoutes'
import swaggerDocs from './swagger'
import dotenv from 'dotenv-safe'
import taskRoutes from './routes/taskRoutes'

dotenv.config({
    allowEmptyValues: true,
    example: '.env.example',
    path: '.env'
})

const app = express()


let mongoURI: string


const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, 
    max: 100, 
    standardHeaders: true, 
    legacyHeaders: false, 
})
app.use(limiter)
  

const allowedOrigins = ["http://localhost:5173","http://127.0.0.1:5173"].filter(Boolean).map(origin => origin?.replace(/\/$/, ''));

const corsOptions = {
  origin:  (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    const cleanedOrigin = origin?.replace(/\/$/, '') || '';
    if (!origin || allowedOrigins.includes(cleanedOrigin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"]
};
app.use(cors(corsOptions));
app.use(bodyParser.json());


app.use('/api/auth',authRoutes)
app.use('/api/tasks', taskRoutes)

app.use(morgan('tiny', { stream: { write: (message) => logger.http(message.trim()) } }))


if (process.env.NODE_ENV === 'development') {
    mongoURI = process.env.DB_URL || ''
}else {
    throw new Error('Environment not recognized.')
}

try {
    mongoose.connect(mongoURI)
    mongoose.connection.on('connected', () => {
        console.log('Connected to mongo inst')
    })
} catch (error) {
    console.log(error)
}

const PORT = process.env.PORT || 8070

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`)
    swaggerDocs(app, 8070)
})
