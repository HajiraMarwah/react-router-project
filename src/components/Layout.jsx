import React from 'react'
import Header from './Header/Header'
import Footer from './Footer/Footer'
import {Outlet} from "react-router-dom"  //outlet make use of  layout as base and keeps its  compo up r down same
                                        //   means outlet is used between header and footer,header and footer will be
                                        //     same whereas things in outlet will be chnaging

function Layout() {
  return (
   <>
   <Header />
   <Outlet />
   <Footer />
   </>
  )
}

export default Layout