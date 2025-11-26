import React, { useState } from 'react'
import '@/styles/ui.css'
export function RegisterForm(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  function onSubmit(e: React.FormEvent){
    e.preventDefault()
    if(!email || !password || !confirm){ setMsg('Completa todos los campos.'); return }
    if(password !== confirm){ setMsg('Las contraseñas no coinciden.'); return }
    setMsg('✅ Registro exitoso (demo).')
  }
  return (
    <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
      <h3>Registrarse</h3>
      <label>Email <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
      <label>Contraseña <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} /></label>
      <label>Confirmar <input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} required minLength={6} /></label>
      <button className="btn" type="submit">Crear cuenta</button>
      {msg && <small>{msg}</small>}
    </form>
  )
}
