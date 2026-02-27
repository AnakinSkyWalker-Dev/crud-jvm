import { Hono } from 'hono'
import { trainerController } from '../controllers/trainer.controller'

const router = new Hono()

router.get('/', trainerController.getAll)
router.get('/:id', trainerController.getById)
router.post('/', trainerController.create)
router.put('/:id', trainerController.update)
router.delete('/:id', trainerController.delete)

export default router