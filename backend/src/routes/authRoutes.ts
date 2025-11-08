import express, { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import User, { IUser } from '../models/User'


const authRoutes = express.Router()


/**
 * @openapi
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64ffeb0123a4567890abcd12
 *         name:
 *           type: string
 *           example: Abha Rani
 *         email:
 *           type: string
 *           example: abha@example.com
 */

/**
 * @openapi
 * /api/auth/signup:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Create a new user account
 *     description: Registers a new user and returns a JWT token upon successful signup.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SignupRequest'
 *     responses:
 *       200:
 *         description: Successfully created user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       422:
 *         description: Missing or invalid data
 *       500:
 *         description: Internal server error
 */
authRoutes.post('/signup', async (req, res) => {
    const { name, email, password } = req.body as { name: string, email: string; password: string }

    try {

        const user: IUser = new User({ name, email, password })
        await user.save()

        const secretKey = process.env.SECRET_KEY
        if (!secretKey) {
            throw new Error('SECRET_KEY environment variable is not set.')
        }
        const token = jwt.sign({ userId: user._id }, secretKey)

        res.send({ user, token })
    } catch (err) {

        return res.status(422).send((err as Error).message)
    }
})

/**
 * @openapi
 * /api/auth/signin:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Sign in a user
 *     description: Authenticates an existing user and returns a JWT token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthRequest'
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
 *       401:
 *         description: Invalid email or password
 *       422:
 *         description: Missing email or password
 *       500:
 *         description: Internal server error
 */
authRoutes.post('/signin', async (req: Request, res: Response) => {
    const { email, password } = req.body as { email: string; password: string }

    if (!email || !password) {
        return res.status(422).send({ error: 'Must provide email and password' })
    }

    try {
        const user: IUser | null = await User.findOne({ email })

        if (!user) {
            return res.status(401).send({ error: 'Invalid email or password' })
        }

        const isPasswordValid: boolean = await user.comparePassword(password)

        if (!isPasswordValid) {
            return res.status(401).send({ error: 'Invalid email or password' })
        }
        const secretKey = process.env.SECRET_KEY
        if (!secretKey) {
            throw new Error('SECRET_KEY environment variable is not set.')
        }
        const token = jwt.sign({ userId: user._id }, secretKey)
        res.send({ user, token })
    } catch (error) {
        return res.status(500).send({ error: 'Internal Server Error' })
    }
})


export default authRoutes
