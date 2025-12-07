import React from 'react'
import Navbar from '../components/Navbar'
import Aside from '../components/Aside'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div>
        <div>
            <Navbar/>
        </div>
        <div className='flex'>
            <Aside/>
            <Outlet/>
        </div>
    </div>
  )
}

export default AdminLayout