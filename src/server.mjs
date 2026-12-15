import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'ShopZone Payment Backend Running!'
  })
})

app.post('/api/payment/create', (req, res) => {
  const { amount, customerName } = req.body

  if (!amount || !customerName) {
    return res.status(400).json({
      success: false,
      message: 'Missing payment details'
    })
  }

  res.json({
    success: true,
    message: 'Demo payment request created',
    amount,
    customerName,
    status: 'PENDING'
  })
})

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000')
})