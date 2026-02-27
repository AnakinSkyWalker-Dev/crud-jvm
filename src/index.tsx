import { Hono } from 'hono'
import userRoutes from './routes/user.routes'
import trainerRoutes from './routes/trainer.routes'
import subscriptionRoutes from './routes/subscription.routes'
import paymentRoutes from './routes/payment.routes'
import App from './pages/index.page'
import { readFileSync } from 'fs'

const app = new Hono()

app.get("/index.css", (c) => {
  const css = readFileSync("src/pages/components/layout.style.css", "utf-8")
  return c.body(css, 200, { "Content-Type": "text/css" })
})

app.get('/', (c) => c.html(`<!DOCTYPE html>${<App />}`))

app.route('/users', userRoutes)
app.route('/trainers', trainerRoutes)
app.route('/subscriptions', subscriptionRoutes)
app.route('/payments', paymentRoutes)

export default app