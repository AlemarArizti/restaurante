import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router";
import { FirebaseContext } from '../../firebase'

import Platillo from '../ui/Platillo'

const Menu = () => {

  const [platillos, guardarPlatillos] = useState([])

  const { firebase } = useContext(FirebaseContext);

  useEffect(() => {
    const obtenerPlatillos = () => {
      firebase.db.collection('productos').onSnapshot(handleSnapShot)
    }
    obtenerPlatillos();
  }, [])

  //snapshot usa base de datos en tiempo real de firestor

  function handleSnapShot(snapshot) {
    const platillos = snapshot.docs.map(doc => {
      return {
        id: doc.id,
        ...doc.data()
      }
    });
    guardarPlatillos(platillos)
  }

  return (
    <>
      <h1 className="text-3xl font-ligth mb-4">Menu</h1>
      <Link to="/nuevo-platillo" className="ml-3 bg-blue-800 hover:bg-blue-700, inline-block mb-5 text-white uppercase font-bold">Agregar Platillo</Link>
      {platillos.map(platillo => (
        <Platillo
          key={platillo.id}
          platillo={platillo}
        />
      ))}
    </>
  )
}

export default Menu