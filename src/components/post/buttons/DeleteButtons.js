import axios from 'axios'
import React from 'react'
import { Button } from 'react-bootstrap'
import { confirmAlert } from 'react-confirm-alert'
import { DELETE_POST_ENDPOINT } from '../../../helpers/endpoints'
import { useDispatch } from 'react-redux'
import { getUserPosts } from '../../../actions/postAction'
import { toast } from 'react-toastify'


//La funcion recibe como parametro el id del post  a eliminar
export default function DeleteButtons({postId, title}) {
    const dispatch = useDispatch();

    //Fincion para lanzar un confirm Alert
    const createAlert  = () => {
        confirmAlert({
            title: "Eliminar post",
            message: "Estas seguro que deseal elimianr el post ${title}",
            buttons: [
                {
                    label: 'Si',
                    onClick: () =>{deletePost()}
                },
                {
                    label: 'No',
                    onClick: ()=>{return false}
                }
            ]
        })
    }

    //Funcion para eliminar el post
    const deletePost = async () =>{
        try{
            //Eliminamos el post
            await axios.delete(`${DELETE_POST_ENDPOINT}/${postId}`);
            //recuperamos todos los post
            await dispatch(getUserPosts())
            toast.info("El post se ha eliminado", {position: "bottom-center", autoClose: 2000});
        }catch(error){
            toast.error(error.response.data.message, {position: "bottom-center", autoClose: 2000});
        }
    }
  return (
    <Button 
    onClick={createAlert}
    variant='primary' 
    size='sm'>Eliminar</Button>
  )
}
