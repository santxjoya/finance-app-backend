import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { pool } from '../config/database.js'

export const signupService = async (email, password) => {
  const existing = await pool.query(
    'SELECT id FROM users WHERE email = $1',
    [email]
  )

  if (existing.rows.length > 0) {
    throw new Error(`El email ${email} ya está registrado`)
  }

  const hashed = await bcrypt.hash(password, 10)

  const result = await pool.query(
    'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
    [email, hashed]
  )

  const user = result.rows[0]

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )

  return { user, token }
}

export const signinService = async (email, password) => {
  const result = await pool.query(
    'SELECT id, email, password FROM users WHERE email = $1',
    [email]
  )

  if (result.rows.length === 0) {
    throw new Error('Credenciales inválidas')
  }

  const user = result.rows[0]

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    throw new Error('Credenciales inválidas')
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return {
    message: `Bienvenido ${user.email}`,
    token,
    user: {
      id: user.id,
      email: user.email,
    },
  }
}
