import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from './config/db.js'
import documentRoutes from './routes/documentRoutes.js'

// import aiRoutes from "./routes/aiRoutes.js"

dotenv.config(); // ✅ load .env before using process.env

const app = express()

// Connect to MongoDB
connectDB();


// Middleware to handle CORS
app.use(cors({ origin: "http://localhost:3000" }))
app.use(express.json())

// app.use("/api/ai", aiRoutes)

app.get("/", (req, res) => {
  res.json({ message: "API running" })
})

// Routes
app.use('/api/documents', documentRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
