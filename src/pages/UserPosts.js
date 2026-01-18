import React, {useState, useEffect} from 'react';
import Post from '../components/post/Post';
import Placeholder from '../components/utils/Placeholder';
import { useSelector, useDispatch } from 'react-redux';
import { getUserPosts } from '../actions/postAction';
import { toast } from 'react-toastify';
import NoPost from '../components/utils/NoPost';

export default function UserPosts() {

  //constante para saber cuando estamos trayendo datos desde la api
  //La inicializamos por defecto a true y al final de recuperar los
  //datos de los pots la pasaremos a false
  const [fetching, setFetching] = useState(false);

  //recuperamos fetched
  const fetched = useSelector(state => state.posts.fetched);
  //recuperamos los posts
  const posts =  useSelector(state => state.posts.posts);
  const dispatch = useDispatch();

  //invocamos nuestro microservicio
  useEffect(() =>{
   async function fetchedPosts() {
    if(!fetched){ //Si no hemos traido los posts desde el API
      try{
        setFetching(true);
        //Invocamos a la funcion que recupera los Posts
        await dispatch(getUserPosts());
        setFetching(false);
      }catch(error){
        toast.error(error.response.data.message, {position: "bottom-center", autoClose: 2000});
      }
    }
   }
   fetchedPosts();
  },
    [dispatch, fetched]
  );

  return (
    <div>
      <div class="container-fluid text-sm-center p-5 bg-light"> 
         <h1>Mis posts</h1>
      </div>
      {fetching && <Placeholder></Placeholder>}
      {!fetching && posts.length===0 && <NoPost></NoPost>} 
      <div>
        {posts.map(post => <Post key={post.postId} post={post} renderControls={true}></Post>)}
      </div>
    </div>
  )
}