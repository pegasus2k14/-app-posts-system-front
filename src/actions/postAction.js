import axios from "axios";
import { SET_USER_POSTS } from "./types";  //Accion a realizar
//Endpoint para recuperar los Post del usuario
import { USER_POSTS_ENDPOINT } from "../helpers/endpoints";
import { type } from "@testing-library/user-event/dist/type";

//Funcion para recuperar los Posts
export const getUserPosts = () => dispatch =>{
    //retornamos una nueva promesa
    return new Promise((resolve, reject)=>{
        //realizamos la petiicon al endpoint
        axios.get(USER_POSTS_ENDPOINT)
        .then(response =>{
            dispatch({
                type: SET_USER_POSTS,
                payload: {fetched: true, posts: response.data}
            })
            resolve(response)
        })
        .catch(error =>{
            reject(error)
        })
    })
}