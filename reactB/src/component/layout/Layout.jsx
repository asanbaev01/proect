import React from 'react'
import Top1 from '../top1/Top1'
import {Outlet} from 'react-router-dom'
import Top8 from '../top8/Top8'

function Layout() {
  return (
    <div>
      <Top1/>
      <Outlet/>
      <Top8/>
    </div>
  )
}

export default Layout
