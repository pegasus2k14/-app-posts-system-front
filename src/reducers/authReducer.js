import { SET_CURRENT_USER } from "../actions/types";  // ¡Importa la constante correctamente!

const initialState = {loggedIn:false, user: {}};

function authReducer(state = initialState, action){
    //constante que va a almacenar la accion y el payload de la accion
    const{type, payload } = action;
    
    switch(type){
      case SET_CURRENT_USER:
          return {
              //retornamos el estado actual 
              ...state,
              loggedIn: payload.loggedIn,
              user: payload.user
          }
      default:
          //Retornamos el estado por defecto
          return state;
    }
    
}

export default authReducer;