import React from 'react'
import '@/styles/ui.css'
type Props = { src?: string; poster?: string; title?: string; subtitle?: string }
export function VideoHero({ src = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster, title='Aprende React + TS', subtitle='Vite • Estado • Hooks • UI' }: Props){
  return (
    <section id="video" className="container" style={{display:'grid', gap: 12, paddingTop: 16}}>
      <h2 style={{margin:0}}>{title}</h2>
      <p style={{marginTop:0, color:'#6b7280'}}>{subtitle}</p>
      <video controls poster={poster} style={{width:'100%', borderRadius: 16, border:'1px solid #e5e7eb'}}>
        <source src={src} type="video/mp4" />
        Tu navegador no soporta el elemento de video.
      </video>
    </section>
  )
}
