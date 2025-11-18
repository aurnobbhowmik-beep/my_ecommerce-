import aws4 from 'aws4'
import https from 'https'

export default async function handler(req,res){
  // This is a stub showing how to sign requests for Amazon PA-API.
  // You MUST set AMAZON_ACCESS_KEY and AMAZON_SECRET_KEY and region/host correctly.
  const { asin } = req.query
  if (!process.env.AMAZON_ACCESS_KEY) return res.status(500).json({message:'AMAZON keys not configured'})
  const opts = {
    host: 'webservices.amazon.com',
    path: `/paapi5/getitems?asin=${asin}`,
    service: 'execute-api',
    region: 'us-east-1',
    method: 'GET',
    headers: {
      'Content-Type':'application/json'
    }
  }
  aws4.sign(opts, { accessKeyId: process.env.AMAZON_ACCESS_KEY, secretAccessKey: process.env.AMAZON_SECRET_KEY })
  const req2 = https.request(opts, r2=>{
    let body=''
    r2.on('data', c=>body+=c)
    r2.on('end', ()=> res.status(r2.statusCode).send(body))
  })
  req2.on('error', e=> res.status(500).json({message:e.message}))
  req2.end()
}
