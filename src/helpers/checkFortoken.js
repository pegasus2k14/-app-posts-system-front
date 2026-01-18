import setAuthToken from "./setAuthToken"
import { jwtDecode } from "jwt-decode";
import store from "../store"
import { setCurrentUser } from "../actions/authActions";
import { logoutUser } from "../actions/authActions";

const checkFortoken = () =>{
  //Comprobamos si existe un token en el local Storage
  //y su fecha de expiracion
  if(localStorage.jwtToken){
    //Nos auxiliamos de la funcion setAuthToken para setear el
    //token a los headers de axios
    setAuthToken(localStorage.jwtToken);
    //decodificamos el Token
    const decoded =jwtDecode(localStorage.jwtToken);
    //usamos dispatch del store de la aplicacion para 
    //ejecutar una funcion setCurrentUser() de authActions
    store.dispatch(setCurrentUser({
      user:decoded,
      loggedIn: true
    }));
    //Comprobamos que el tokem no haya expirado
    const currentTime = Math.floor(Date.now() / 1000); //tiempo actual
    //si el token expiro
    if(decoded.exp < currentTime){
      //Cerramos sesion
      store.dispatch(logoutUser());
      //direccionamos a la vista de autenticacion
      window.location.href = "/signin";
    }
    

  }
}

export default checkFortoken;