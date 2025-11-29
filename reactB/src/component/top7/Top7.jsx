import React from 'react'
import './top7.css'
import rre1 from '../../assets/rec1.png'
import rre2 from '../../assets/rec2.png'
import rre3 from '../../assets/rec3.png'


function Top7() {
  const data = [
    {
      id: 1,
      title: "Puff Pastry",
      price: "$8",
      img: rre1
    },
    {
      id: 2,
      title: "Doughnuts",
      price: "$8",
      img: rre2
    },
    {
      id: 3,
      title: "Brownies",
      price: "$8",
      img: rre3
    }
  ]

  return (
    <div className="top7">
      <h1 className="top7-title">Featured Treats</h1>

      <div className="top7-wrapper">
        {data.map((el) => (
          <div className="top7-card" key={el.id}>
            <img src={el.img} alt={el.title} />
            <div className="top7-info">
              <span className="top7-name">{el.title}</span>
              <span className="top7-price">{el.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Top7
