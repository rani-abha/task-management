import bcrypt from 'bcrypt'
import mongoose, { Document, Schema } from 'mongoose'

/**
 * @openapi
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *        
 *       required:
 *         - name
 *         - email
 *         - password
 */

export interface IUser extends Document {
    readonly _id: string
    name: string
    email: string
    password: string
    comparePassword: (candPassword: string) => Promise<boolean>
}

const userSchema: Schema = new Schema<IUser>({
    name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters'] 
},
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: [6, 'Password must be at least 6 characters long'],
        maxlength: [100, 'Password cannot exceed 100 characters']
    },
})

userSchema.pre('save', function (next) { 
    const user = this as unknown as IUser
    if (!user.isModified('password')|| !user.password) {
        return next()
    }

    bcrypt.genSalt(10, (err: Error | undefined, salt: string) => {
        if (err) {
            return next(err)
        }
        bcrypt.hash(user.password, salt, (err: Error | undefined, hash: string) => {
            if (err) {
                return next(err)
            }
            user.password = hash
            next()
        })
    })
})

userSchema.methods.comparePassword = function (candPassword: string) {
    const user = this as unknown as IUser
    return new Promise((resolve, reject) => {
        bcrypt.compare(candPassword, user.password, (err: Error | undefined, isMatch: boolean) => {
            if (err) {
                return reject(err)
            }
            if (!isMatch) {
                return reject(false)
            }
            resolve(true)
        })
    })
}

export default mongoose.model<IUser>('UserModel', userSchema,'users')