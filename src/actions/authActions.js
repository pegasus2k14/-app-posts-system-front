//Funcion loginUser

import axios from "axios";
import { LOGIN_ENDPOINT, REGISTER_ENDPOINT } from "../helpers/endpoints";
import { jwtDecode } from "jwt-decode";
import { type } from "@testing-library/user-event/dist/type";
import { SET_CURRENT_USER } from "./types";
import setAuthToken from "../helpers/setAuthToken";

//usamos dispatch para en caso de que queramos llamar otra accion
//userData son los datos que recibimos desde el formulario
export const loginUser = (userData) => dispatch =>{
    console.log(userData)
    
    return new Promise((resolve, reject) =>{
       //invocacion Post
        axios.post(LOGIN_ENDPOINT, userData, {
        headers: {'Accept':'application/json', 'Content-type': 'application/json'}
      }).then(response=>{
        console.log(response);

        //almacenamos el token(authorization) y el userId
        const{authorization, userId} = response.headers;

        //Almacenamos el token en el localStorage
        localStorage.setItem('jwtToken',authorization);

        //Seteamos el token a Axios
        setAuthToken(authorization);

        //decodificamos el Token
        const decoded =jwtDecode(authorization); 
        
        //Si se obtuvo respuesta del servicio
        resolve(response)

        //Mediante dispatch() invocamos la funcion setCurrentUser
        //le pasamos como parametro un objeto con el token decodificado y un valor true
        dispatch(setCurrentUser({user:decoded, loggedIn: true}))

      }).catch(error=>{
        //Si ocurrio un error
        reject(error);
      })
    });
}

//Recibe el token decodificado y la variable booleana
export const setCurrentUser =({user, loggedIn})=>{
  //retornamos un objeto con la accion que deseamos realizar y un objeto con el token decodificado y el booleano true
  return {
    type: SET_CURRENT_USER,
    payload: {user, loggedIn}
  }

}

  //Funcion para finalizar la sesion de los usuarios
  export const logoutUser = ()=> dispatch =>{
    //Removemos el token del localStorage
    localStorage.removeItem("jwtToken");
    //A axios le seteamos false que la funcion borre el header Authorization de axios (el token)
    setAuthToken(false);
    //seteamos  valores para anular el usuario actual en sesion
    dispatch(setCurrentUser({
      user: {},
      loggedIn: false
    }))
  }

  export const registerUser = (userData) => dispatch =>{
    console.log(userData)
    
    return new Promise((resolve, reject) =>{
       //invocacion Post
        axios.post(REGISTER_ENDPOINT, userData, {
        headers: {'Accept':'application/json', 'Content-type': 'application/json'}
      }).then(response=>{
        console.log(response);
        
      
        //Si se obtuvo respuesta del servicio
        resolve(response)

      }).catch(error=>{
        //Si ocurrio un error
        reject(error);
      })
    });
}