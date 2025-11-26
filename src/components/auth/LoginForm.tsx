import React, { useState } from 'react'
import '@/styles/ui.css'
export function LoginForm(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if(!email || !password){ setMsg('Completa todos los campos.'); return }
    setMsg('✅ Inicio de sesión exitoso (demo).')
  }
  return (
    <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
      <h3>Iniciar sesión</h3>
      <label>Email <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
      <label>Contraseña <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
      <button className="btn primary" type="submit">Entrar</button>
      {msg && <small>{msg}</small>}
    </form>
  )
}
