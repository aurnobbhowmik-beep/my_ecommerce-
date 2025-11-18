import fs from 'fs'
import path from 'path'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const DB = path.join(process.cwd(), process.env.DATABASE_FILE || './data/database.sqlite')

function readJSON(){
  const jf = path.join(process.cwd(), 'data', 'db.json')
  if (!fs.existsSync(jf)) return { users: [], products: [] }
  return JSON.parse(fs.readFileSync(jf,'utf8'))
}
export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  const db = readJSON()
  const user = db.users.find(u=>u.email === email)
  if (!user) return res.status(401).json({message:'invalid credentials'})
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({message:'invalid credentials'})
  const token = jwt.sign({id:user.id,email:user.email,role:user.role}, process.env.JWT_SECRET || 'devsecret', {expiresIn:'7d'})
  res.json({token})
}
