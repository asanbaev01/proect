import React, { useState, useEffect } from 'react'
import './top3.css'
import Top2 from '../top2/Top2'
import axios from 'axios'


const MyBac = 'https://692692df26e7e41498fab736.mockapi.io/myApi'

function Top3() {
  const [pro, setPro] = useState([])

  async function renderPro() {
    try {
      const result = await axios.get(MyBac)
      setPro(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    renderPro()
  }, [])   

 return (
      <>
         <h1 className='top'>Top Products</h1>
       <div className="cards">
    {pro.map((el) => (
      <Top2 key={el.id} el={el} />
    ))}
  </div>
      </>
 
)

}

export default Top3
