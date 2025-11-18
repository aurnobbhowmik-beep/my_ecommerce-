export default async function handler(req,res){
  // Basic sandbox stub for SSLCOMMERZ. For production implement callback handlers.
  if (req.method !== 'POST') return res.status(405).end()
  const { amount, order_id } = req.body
  if (!process.env.SSLCOMMERZ_STORE_ID) return res.status(500).json({message:'SSLCOMMERZ not configured'})
  // return a fake redirect page url from the sandbox
  res.json({payment_url: 'https://sandbox.sslcommerz.com/gwprocess/v4/gw.php?fake_txn=1&order_id=' + encodeURIComponent(order_id)})
}
