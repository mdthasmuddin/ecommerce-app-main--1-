import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import connectCloudinary from './config/cloudinary.js'
import connectDB from './config/mongodb.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import productRouter from './routes/productRoute.js'
import userRouter from './routes/userRoute.js'

//App Config
const app = express()
const port = process.env.PORT || 4001

//middlewares
app.use(express.json())
app.use(cors())
connectDB()
connectCloudinary()

//api endpoints
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/orders', orderRouter)

app.get("/",(req,res)=>{
    res.send("Api working")
})

app.listen(port, ()=> console.log('Server started on PORT : '+ port))