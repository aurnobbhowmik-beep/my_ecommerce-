import { useEffect, useState } from 'react'

export default function Admin(){
  const [products, setProducts] = useState([])
  useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(setProducts) },[])
  return (<main style={{padding:24,fontFamily:'system-ui'}}>
    <h1>Admin Dashboard</h1>
    <p>Products:</p>
    <ul>
      {products.map(p=> <li key={p.id}>{p.title} — {p.price} {p.currency}</li>)}
    </ul>
  </main>)
}
