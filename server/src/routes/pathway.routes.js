import express from 'express'
const router = express.Router()
router.get('/', (req, res) => {
  res.json({ success: true, message: 'pathway routes placeholder' })
})
export default router
