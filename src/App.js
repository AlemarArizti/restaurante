import '/Users/alemararizti/Desktop/reactNative/restaurante/src/css/main.css'
import './App.css';
import { Routes, Route } from 'react-router'

import firebase, { FirebaseContext } from './firebase'

import Ordenes from './components/paginas/Ordenes'
import Menu from './components/paginas/Menu'
import NuevoPlatillo from './components/paginas/NuevoPlatillo'
import SideBar from './components/ui/SideBar'

function App() {
  return (
    <FirebaseContext.Provider
    value={{firebase}}
    >
      <div className='md:flex min-h-screen'>
        <SideBar />
        <div className='md:w-4/5 p-6'>
          <Routes>
            <Route path="/" element={<Ordenes />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/nuevo-platillo" element={<NuevoPlatillo />} />
          </Routes>
        </div>
      </div>

    </FirebaseContext.Provider>
  );
}

export default App;
