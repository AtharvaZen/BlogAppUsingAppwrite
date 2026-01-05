import React from 'react'
import { useDispatch } from 'react-redux'
import authService from "../../appwrite/config"
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const disptach = useDispatch()
    const logoutHandler =()=>{
        authService.logout().then(()=>{
            disptach(logout())
        })
    }


  return (
    <div>
      <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-200 rounded-full'>logout</button>
    </div>
  )
}

export default LogoutBtn
