import { readDB, writeDB } from '../../../server/db'
export default function handler(req,res){
  const token = req.headers['x-sync-token'] || req.query.secret
  if (!token || token !== process.env.CRON_SECRET_KEY) return res.status(401).json({message:'unauthorized'})
  const db = readDB()
  // simple sync example: mark lastSynced
  db.lastSync = new Date().toISOString()
  writeDB(db)
  res.json({ok:true, lastSync: db.lastSync})
}
