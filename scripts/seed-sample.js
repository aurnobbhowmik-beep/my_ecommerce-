/**
 * Seed sample products
 * Usage: node scripts/seed-sample.js
 */
const fs = require('fs')
const path = require('path')
const jf = path.join(process.cwd(), 'data', 'db.json')
let db = { users: [], products: [] }
if (fs.existsSync(jf)) db = JSON.parse(fs.readFileSync(jf,'utf8'))
db.products = db.products || []
if (db.products.length === 0){
  db.products.push(
    { id: 'p1', title: 'Sample Phone Case', price: 250, currency: 'BDT', link: 'https://amazon.example/product/1', image: '', sku: 'CASE001' },
    { id: 'p2', title: 'Sample Powerbank', price: 1200, currency: 'BDT', link: 'https://example.com/product/2', image: '', sku: 'PB002' }
  )
  fs.mkdirSync(path.dirname(jf), {recursive:true})
  fs.writeFileSync(jf, JSON.stringify(db, null, 2))
  console.log('Seeded sample products')
} else {
  console.log('Products already seeded')
}
