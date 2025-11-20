const Stripe = require('stripe')

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' })
  const secret = process.env.STRIPE_SECRET_KEY
  if (!secret) return res.status(500).json({ error: 'Stripe not configured' })
  const stripe = Stripe(secret)
  const body = req.body || {}
  const items = body.items || []
  try {
    const line_items = items.map(i => ({
      price_data: {
        currency: 'cny',
        product_data: { name: i.product.name },
        unit_amount: Math.round(i.product.price * 100)
      },
      quantity: i.quantity
    }))
    const success = (process.env.SUCCESS_URL || `${req.headers['x-forwarded-proto']||'https'}://${req.headers.host}/orders`) + '?success=1'
    const cancel = (process.env.CANCEL_URL || `${req.headers['x-forwarded-proto']||'https'}://${req.headers.host}/order/confirm`) + '?canceled=1'
    const session = await stripe.checkout.sessions.create({ mode: 'payment', line_items, success_url: success, cancel_url: cancel })
    res.status(200).json({ url: session.url })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}