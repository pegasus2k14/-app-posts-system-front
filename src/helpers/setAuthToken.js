import axios from "axios";

const setAuthToken = token=>{
    //Si el token existe
    if(token){
    //Seteamos el token al header common de axios    
    axios.defaults.headers.common["Authorization"]=token;
  }else{
    //borramos el header Authorization
    delete axios.defaults.headers.common["Authorization"];
  }
}

//Exportamos la funcion para poder usarla en otras partes de la aplicacion
export default setAuthToken;