import { Hono } from 'hono'
import { paymentController } from '../controllers/payment.controller'

const router = new Hono()

router.get('/', paymentController.getAll)
router.get('/:id', paymentController.getById)
router.post('/', paymentController.create)
router.put('/:id', paymentController.update)
router.delete('/:id', paymentController.delete)

export default router