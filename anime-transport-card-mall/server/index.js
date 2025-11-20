import express from 'express'
import cors from 'cors'
import Stripe from 'stripe'

const app = express()
app.use(cors())
app.use(express.json())

const stripeSecret = process.env.STRIPE_SECRET_KEY
const stripe = stripeSecret ? new Stripe(stripeSecret) : null

app.get('/health', (req, res) => res.json({ ok: true }))

app.post('/create-checkout-session', async (req, res) => {
  if (!stripe) return res.status(500).json({ error: 'Stripe not configured' })
  const { items } = req.body || {}
  try {
    const line_items = (items || []).map((i) => ({
      price_data: {
        currency: 'cny',
        product_data: { name: i.product.name },
        unit_amount: Math.round(i.product.price * 100)
      },
      quantity: i.quantity
    }))
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: (process.env.SUCCESS_URL || 'http://localhost:5173/orders') + '?success=1',
      cancel_url: (process.env.CANCEL_URL || 'http://localhost:5173/order/confirm') + '?canceled=1'
    })
    res.json({ url: session.url })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

const port = process.env.PORT || 8787
app.listen(port, () => console.log('Server running on http://localhost:' + port))