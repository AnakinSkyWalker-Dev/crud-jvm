import { Hono } from 'hono'
import { userController } from '../controllers/user.controller'

const router = new Hono()

router.get('/', userController.getAll)
router.get('/:id', userController.getById)
router.post('/', userController.create)
router.put('/:id', userController.update)
router.delete('/:id', userController.delete)

export default router