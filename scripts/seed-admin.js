/**
 * Seed admin user into data/db.json
 * Usage:
 *  ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=Admin@123 node scripts/seed-admin.js
 */
const fs = require('fs')
const path = require('path')
const bcrypt = require('bcryptjs')
const email = process.env.SEED_ADMIN_EMAIL || process.env.ADMIN_EMAIL || 'admin@example.com'
const pass = process.env.SEED_ADMIN_PASS || process.env.ADMIN_PASSWORD || 'Admin@123'
const jf = path.join(process.cwd(), 'data', 'db.json')
let db = { users: [], products: [] }
if (fs.existsSync(jf)) db = JSON.parse(fs.readFileSync(jf,'utf8'))
const exists = db.users.find(u=>u.email === email)
if (!exists){
  const hash = bcrypt.hashSync(pass, 10)
  db.users.push({ id: 'admin-1', email, passwordHash: hash, role: 'admin' })
  fs.mkdirSync(path.dirname(jf), {recursive:true})
  fs.writeFileSync(jf, JSON.stringify(db, null, 2))
  console.log('Seeded admin:', email)
} else {
  console.log('Admin already exists:', email)
}
