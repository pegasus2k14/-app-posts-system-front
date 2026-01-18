import axios from 'axios';
import React, {useState, useEffect} from 'react'
import { PUBLIC_POST_ENDPOINT } from '../helpers/endpoints';
import Post from '../components/post/Post';
import Placeholder from '../components/utils/Placeholder';
import NoPost from '../components/utils/NoPost';

export default function Posts() {
  //Constante que almacenara un arreglo de post que recuperaremos desde
  //la API
  const [posts, setPost] = useState([]);
  //constante para saber cuando estamos trayendo datos desde la api
  //La inicializamos por defecto a true y al final de recuperar los
  //datos de los pots la pasaremos a false
  const [fetching, setFetching] = useState([true]);

  //invocamos nuestro microservicio
  useEffect(
    ()=>{
      //Invocamos al endpoint
      axios.get(PUBLIC_POST_ENDPOINT).then(response=>{
        //pasamos el response a la constante que almacena los posts
        setPost(response.data);
        //Cambiamos el valor de la variable bandera
        setFetching(false);
      }).catch(e=>{
        console.error(e); //imprimimos en consola el error
        setFetching(false);
      })
    },
    []
  );

  return (
    <div>
      <div class="container-fluid text-sm-center p-5 bg-light"> 
        <h1>Ultimos posts publicos</h1>
      </div>
        {fetching && <Placeholder></Placeholder>}
        {!fetching && posts.length===0 && <NoPost></NoPost>}  
      <div>
        {posts.map(post => <Post key={post.postId} post={post}  renderControls={false}></Post>)}
      </div>
    </div>
  )
}
