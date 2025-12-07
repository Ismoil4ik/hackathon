import React from 'react'
import Navbar from '../components/Navbar'
import Aside from '../components/Aside'

const AdminLayout = () => {
  return (
    <div>
        <div>
            <Navbar/>
        </div>
        <div>
            <Aside/>
            <Outlet/>
        </div>
    </div>
  )
}

export default AdminLayout