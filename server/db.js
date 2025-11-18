import fs from 'fs'
import path from 'path'
const DBFILE = path.join(process.cwd(), 'data', 'db.json')
export function readDB(){
  if (!fs.existsSync(DBFILE)) {
    const initial = { users: [], products: [] }
    fs.mkdirSync(path.dirname(DBFILE), {recursive:true})
    fs.writeFileSync(DBFILE, JSON.stringify(initial, null, 2))
    return initial
  }
  return JSON.parse(fs.readFileSync(DBFILE,'utf8'))
}
export function writeDB(data){
  fs.writeFileSync(DBFILE, JSON.stringify(data, null, 2))
}
