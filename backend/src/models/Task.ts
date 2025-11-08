import mongoose, { Document, Schema } from 'mongoose'

export interface ITask extends Document {
  userId: mongoose.Types.ObjectId
  title: string
  description?: string
  dueDate?: Date
  status: 'pending' | 'in-progress' | 'completed'
}

const TaskSchema = new Schema<ITask>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    dueDate: { type: Date },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending'
    }
  },
  { timestamps: true }
)

export default mongoose.model<ITask>('Task', TaskSchema)
