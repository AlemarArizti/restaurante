import React from "react";
import {NavLink} from 'react-router-dom'

const SideBar = () =>{
    return(
       <div className="md:w-1/5 bg-gray-800">
        <div className="p-6">
          <p className="uppercase text-white text-2xl tracking-wide text-center font-bold">RestaurantApp</p>

          <p className="mt-3 text-gay-600">Administra tu rrstaurant en las siguientes opciones:</p>

          <nav>
            <NavLink to='/' className="p-1 text-gray-400 block hover:bg-yellow-500 hover:text-gray-900" >Ordenes</NavLink>
            <NavLink to='/menu' className="p-1 text-gray-400 block hover:bg-yellow-500 hover:text-gray-900" >Menu</NavLink>
            <NavLink to='/nuevo-platillo' className="p-1 text-gray-400 block hover:bg-yellow-500 hover:text-gray-900" >Nuevo platillo</NavLink>

          </nav>
        </div>
       </div>
    )
}

export default SideBar