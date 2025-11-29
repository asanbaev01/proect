import React, { useState, useEffect } from 'react'
import './top5.css'
import axios from 'axios'

const MyBac = 'https://692692df26e7e41498fab736.mockapi.io/dat'

function Top5() {
  const [items, setItems] = useState([])

  async function fetchItems() {
    try {
      const res = await axios.get(MyBac)
      setItems(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  return (
    <div className="ex-section">

      <h1 className="ex-title">Explore More</h1>

      <div className="ex-tabs">
        <span className="ex-tab active">Cake</span>
        <span className="ex-tab">Muffins</span>
        <span className="ex-tab">Croissant</span>
        <span className="ex-tab">Bread</span>
        <span className="ex-tab">Tart</span>
        <span className="ex-tab">Favorite</span>
      </div>

      <div className="ex-grid">
        {items.map((el) => (
          <div key={el.id} className="ex-card">
            <img src={el.avatar} alt={el.name} />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Top5