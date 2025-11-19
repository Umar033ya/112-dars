import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState(null)

  const getDaTA = async () => {
    setLoading(true)
    try {
      const res = await fetch("https://68c65fd9442c663bd026db89.mockapi.io/examin9")
      const data = await res.json()
      setData(data)
    } catch (err) {
      setErr(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getDaTA()
  }, [])

  return (
    <div className="app-root">
      {loading && <div className="loading"><span class="loader"></span></div>}
      {err && <div className="error">Error fetching data</div>}

      <div className="cards-grid">
        {data.map(item => (
          <article className="card" key={item.id}>
            <div className="card-img-wrap">
              <img src={item.image} alt={item.name} className="card-img" />
            </div>

            <div className="card-body">
              <h3 className="card-title">{item.name}</h3>
              <p className="card-meta"><span>Brand:</span> {item.brand}</p>
              <p className="card-meta"><span>Category:</span> {item.category}</p>
              <p className="card-meta"><span>Stock:</span> {item.stock}</p>
              <div className="card-price">${item.price}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default App
