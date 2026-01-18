import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

// Este componente actúa como una ruta privada.
// Si el usuario está autenticado (loggedIn), renderiza el contenido protegido (Outlet).
// En caso contrario, redirige al formulario de inicio de sesión.
export default function PrivateRoute() {
  //recuperamos la variable loggedIn desde el estado global de la aplicacion 
  const loggedIn = useSelector(state => state.auth.loggedIn);
  return (
   // Si loggedIn es true, renderizamos las rutas hijas (Outlet)
    // En caso contrario, redirigimos a signin
    loggedIn ? <Outlet /> : <Navigate to="/signin" replace />
    );
  }
