import React from 'react'
import Navbar from '../../components/Admin/Navbar'
import Sidebar from '../../components/Admin/Sidebar'

const Layout = ({children}) => {
  return (
    <React.Fragment>
        <Navbar />
        <div>
            <div>
                <Sidebar />
            </div>
            <div>
                <main>{children}</main>
            </div>
        </div>
    </React.Fragment>
  )
}

export default Layout