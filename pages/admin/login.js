import { useState } from 'react'
import Router from 'next/router'

export default function Login(){
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/admin/login', {
      method:'POST',
      headers:{'content-type':'application/json'},
      body: JSON.stringify({email, password:pass})
    })
    const j = await res.json()
    if (res.ok){
      localStorage.setItem('token', j.token)
      Router.push('/admin')
    }else{
      setErr(j.message || 'login failed')
    }
  }
  return (<main style={{padding:24,fontFamily:'system-ui'}}>
    <h1>Admin Login</h1>
    <form onSubmit={submit}>
      <div><input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><input placeholder="password" type="password" value={pass} onChange={e=>setPass(e.target.value)} /></div>
      <button type="submit">Login</button>
    </form>
    <div style={{color:'red'}}>{err}</div>
  </main>)
}
