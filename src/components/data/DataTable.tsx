import React from 'react'
import '@/styles/ui.css'
type Item = { id: string; name: string; role: string; score: number }
const DATA: Item[] = [
  { id:'u1', name:'Ana', role:'Admin', score: 95 },
  { id:'u2', name:'Juan', role:'User', score: 82 },
  { id:'u3', name:'Luisa', role:'Editor', score: 88 },
  { id:'u4', name:'Carlos', role:'User', score: 71 },
]
export function DataTable(){
  const [sortKey, setSortKey] = React.useState<keyof Item>('score')
  const [asc, setAsc] = React.useState(false)
  const sorted = React.useMemo(() => {
    const cloned = [...DATA]
    cloned.sort((a,b) => {
      const A = a[sortKey]; const B = b[sortKey]
      if (A < B) return asc ? -1 : 1
      if (A > B) return asc ? 1 : -1
      return 0
    })
    return cloned
  }, [sortKey, asc])
  function toggle(key: keyof Item){
    if (sortKey === key) setAsc(a => !a)
    else { setSortKey(key); setAsc(true) }
  }
  return (
    <div>
      <h3>Tabla (mini dashboard)</h3>
      <table className="table">
        <thead>
          <tr>
            <th onClick={()=>toggle('id')}>ID</th>
            <th onClick={()=>toggle('name')}>Nombre</th>
            <th onClick={()=>toggle('role')}>Rol</th>
            <th onClick={()=>toggle('score')}>Score</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(row => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.role}</td>
              <td>{row.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
