import React from 'react'
import './top2.css'

function Top2({el}) {
  return (
    <div className="cardd">

             <div className="card">
     <img src={el.avatar} alt="" className="card-img" />

      <div className="price">${el.price}</div>

      <div className="title">{el.name}</div>

      <div className="bottom-row">
        <button className="info-btn">i</button>
        <button className="add-btn">Add</button>
      </div>
    </div>
    </div>
  )
}
export default Top2
