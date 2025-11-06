import express from 'express'
import { allOrders, placeOrder, placeRazorpayOrder, updateStatus, userOrders, verifyRazorpay } from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

// Admin features
orderRouter.post('/list',adminAuth, allOrders) // Get all orders for admin
orderRouter.post('/status', adminAuth, updateStatus) // Update order status

// Payment features
orderRouter.post('/place', authUser, placeOrder) // Place order using COD
orderRouter.post('/razorpay', authUser, placeRazorpayOrder) // Place order using Razorpay

// User features
orderRouter.post('/userOrders', authUser, userOrders) // Get user orders

// Verify Payment
orderRouter.post('/verifyRazorpay', authUser,verifyRazorpay)

export default orderRouter