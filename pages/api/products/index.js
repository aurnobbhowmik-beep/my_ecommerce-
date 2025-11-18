import { readDB } from '../../../server/db'

export default function handler(req,res){
  const db = readDB()
  if (req.method === 'GET'){
    res.json(db.products)
  } else {
    res.status(405).end()
  }
}
