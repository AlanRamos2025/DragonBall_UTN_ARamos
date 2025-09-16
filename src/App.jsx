import { useState, useEffect } from 'react'
import { Contendor } from "./components/Contenedor"
import { consultar } from "./api/api.js"
import { Tarjeta } from './components/Tarjeta.jsx'
function App() {
  
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
 
   const Busqueda = (evento) => {
    setQuery(evento.target.value)
  }
  
  useEffect(() => {
    async function cargar() {
      setLoading(true)
      const i = await consultar()
      setItems(i)
      setTimeout(() => {
        setLoading(false)
      }, 500)
    }
    cargar()
  }, [])

   const filtrarItems = items.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase())
  )

  if (loading) {
    return <p>Cargando....</p>
  }
  return (
    <div className="bg-gradient-to-l from-blue-400 to-blue-900 min-h-screen flex flex-col justify-center items-center">
    <input
  type="text"
  placeholder="BUSCAR"
  value={query}
  onChange={Busqueda}
  className="
    w-full 
    max-w-md 
    px-4 
    py-2 
    rounded-full
    border-2 
    border-yellow-400
    bg-orange-500 
    text-white 
    placeholder:text-yellow-100 
    focus:outline-none 
    focus:ring-2 
    focus:ring-yellow-300 
    transition-all 
    duration-300
  "
/>

      <Contendor >
        {

          filtrarItems.map((item) => {
            return <Tarjeta item={item} key={item?.id} />

          })
        }
      </Contendor>
    </div>
  )
}

export default App
