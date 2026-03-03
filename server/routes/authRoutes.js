const jwt = require("jsonwebtoken")
const express = require("express")
const User = require("../models/User")
const Otp = require("../models/Otp")

const router = express.Router()

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    const otp = generateOtp()

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    await Otp.deleteMany({ email })

    await Otp.create({
      email,
      otp,
      expiresAt
    })

    res.json({ message: "OTP sent successfully", otp })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})


router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body

    const record = await Otp.findOne({ email, otp })

    if (!record) {
      return res.status(400).json({ message: "Invalid or expired OTP" })
    }

    const user = await User.findOne({ email })

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )

    await Otp.deleteMany({ email })

    res.json({
      message: "Login successful",
      token
    })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router