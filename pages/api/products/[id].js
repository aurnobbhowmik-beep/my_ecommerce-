import { readDB, writeDB } from '../../../server/db'
export default function handler(req,res){
  const db = readDB()
  const { id } = req.query
  if (req.method === 'GET'){
    const p = db.products.find(x=>x.id===id)
    if (!p) return res.status(404).json({message:'not found'})
    return res.json(p)
  }
  res.status(405).end()
}
