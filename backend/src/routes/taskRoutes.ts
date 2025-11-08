import express, { Request, Response } from 'express'
import Task, { ITask } from '../models/Task'
import requireAuth from '../middlewares/requireAuth'
import logger from '../logger'

const router = express.Router()

//Task CRUD for Logged In user
router.use(requireAuth)

/**
 * @openapi
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64ffa1234abc4567890def12
 *         title:
 *           type: string
 *           example: Buy groceries
 *         description:
 *           type: string
 *           example: Buy milk, eggs, and bread
 *         dueDate:
 *           type: string
 *           format: date
 *           example: 2025-11-10
 *         status:
 *           type: string
 *           enum: [pending, in-progress, completed]
 *           example: pending
 *     CreateTaskRequest:
 *       type: object
 *       required:
 *         - title
 *       properties:
 *         title:
 *           type: string
 *           example: Study Node.js
 *         description:
 *           type: string
 *           example: Finish the CRUD module
 *         dueDate:
 *           type: string
 *           format: date
 *           example: 2025-11-09
 *         status:
 *           type: string
 *           enum: [pending, in-progress, completed]
 */

/**
 * @openapi
 * /api/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Create a new task
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskRequest'
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const user = req.user 
    const { title, description, dueDate, status } = req.body

    if (!title) {
      logger.warn(`User ${user?._id} not inserted title`)
      return res.status(400).json({ error: 'Title is required' })
    }

    const task: ITask = new Task({
      userId: user?._id,
      title,
      description,
      dueDate,
      status
    })

    await task.save()
    logger.debug(`Task created: ${task._id} by user ${user?._id}`)
    res.status(201).json(task)
  } catch (err) {
    logger.error(`Error creating task: ${(err as Error).message}`)
    res.status(500).json({ error: 'Failed to create task' })
  }
})

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: Get all tasks for logged-in user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const user = req.user 
    const tasks = await Task.find({ userId: user?._id })
    logger.debug(`Fetched ${tasks.length} tasks for user ${user?._id}`)
    res.json(tasks)
  } catch (err) {
    logger.error(`Error fetching tasks: ${(err as Error).message}`)
    res.status(500).json({ error: 'Failed to fetch tasks' })
  }
})

/**
 * @openapi
 * /api/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get a specific task by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       404:
 *         description: Task not found
 */
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = req.user 
    const task = await Task.findOne({ _id: req.params.id, userId: user?._id })

    if (!task) return res.status(404).json({ error: 'Task not found' })
    res.json(task)
  } catch {
    res.status(400).json({ error: 'Invalid task ID' })
  }
})

/**
 * @openapi
 * /api/tasks/{id}:
 *   put:
 *     tags: [Tasks]
 *     summary: Update a task
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskRequest'
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       404:
 *         description: Task not found
 */
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const user = req.user
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: user?._id },
      req.body,
      { new: true }
    )

    if (!task) {
      logger.warn(`User ${user?._id} task ${req.params.id} does not exits`)
      return res.status(404).json({ error: 'Task not found' })
    }    

    res.json(task)
  } catch {
    res.status(400).json({ error: 'Invalid task ID' })
  }
})

/**
 * @openapi
 * /api/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete a task
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       404:
 *         description: Task not found
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const user = req.user 
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: user?._id
    })

    if (!task) {
      logger.warn(`User ${user?._id} task ${req.params.id} does not exists`)
      return res.status(404).json({ error: 'Task not found' })
    }    
    res.json({ message: 'Task deleted successfully' })
    logger.debug(`Task deleted: ${req.params.id} by user ${user?._id}`)

  } catch {
    res.status(400).json({ error: 'Invalid task ID' })
  }
})

export default router
