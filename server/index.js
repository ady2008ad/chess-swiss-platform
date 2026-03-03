require("dotenv").config()
const authRoutes = require("./routes/authRoutes")
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes)

mongoose.connect("mongodb://127.0.0.1:27017/chessDB")
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.error("MongoDB connection error:", err))

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully 🚀" })
})

//////

app.post("/api/test-create-user", async (req, res) => {
  const User = require("./models/User")

  const user = await User.create({
    name: "Aditya",
    email: "aditya@test.com",
    role: "admin"
  })

  res.json(user)
})

//////



const PORT = 8000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})