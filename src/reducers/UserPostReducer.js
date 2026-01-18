import { SET_USER_POSTS } from "../actions/types";  // ¡Importa la constante correctamente!

//una variable que sera un arreglo de post y una avriable booleana para saber si el post ya
//fue traido desde el API
const initialState = { posts: [], fetched: false };

function UserPostReducer(state = initialState, action) {
    //constante que va a almacenar la accion y el payload de la accion
    const { type, payload } = action;

    switch (type) {
        case SET_USER_POSTS:
            return {
                //retornamos el estado actual 
                ...state,
                fetched: payload.fetched,
                posts: payload.posts
            }
        default:
            //Retornamos el estado por defecto
            return state;
    }

}

export default UserPostReducer;