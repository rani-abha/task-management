import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import UserModel from '../models/User'


//TODO: Change token to refresh token and access token

const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const { authorization } = req.headers

    if (!authorization) {
        return res.status(401).send({ error: 'You must be logged in.' })
    }
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization header missing or malformed' });
    }    
    const token = authorization.replace('Bearer ', '')

    const secretKey = process.env.SECRET_KEY

    if (!secretKey) throw new Error('SECRET_KEY environment variable is not set.')
    
  let payload: any;
  try {
    payload = jwt.verify(token, secretKey);
  } catch (err) {
    console.error("JWT verify failed:", err);
    return res.status(401).send({ error: "Invalid or expired token." });
  }

  const user = await UserModel.findById(payload.userId).select('-password');
  if (!user) {
    return res.status(401).send({ error: "User not found." });
  }
  req.user = user;
  next();
}

export default authMiddleware