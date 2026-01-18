import { signupService, signinService } from '../services/auth.service.js'

export const signup = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await signupService(email, password)
    res.status(201).json(user)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

export const signin = async (req, res) => {
  const { email, password } = req.body

  try {
    const data = await signinService(email, password)
    res.status(200).json(data)
  } catch (error) {
    res.status(401).json({ message: error.message })
  }
}
