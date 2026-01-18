import { Alert, Card, Col, Container, Row } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { isObjEmpty } from '../helpers/helpers';
import { useNavigate, useParams } from "react-router-dom";
import NewPostForm from '../components/forms/NewPostForm';
import validator from 'validator';
import { exposures } from '../helpers/exposures';
import { UPDATE_POST_ENDPOINT, POST_DETAILS_ENDPOINT } from '../helpers/endpoints';
import axios from 'axios';
import { toast } from 'react-toastify';
import { getUserPosts } from '../actions/postAction';
import { useDispatch } from 'react-redux';

export default function Editpost() {

  //Recuperamos el id del post recibido como parametro
  const { id } = useParams();

   //para guardar el post en el state del componente
   const [post, setPost] = useState(null);
  
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //Cuando el componente se renderize por primera vez
  //Recuperamos el Post desde el API mediante el Id
  //invocamos nuestro microservicio
    useEffect(
        () => {
            //Invocamos al endpoint
            console.log("ID: " + id)
            axios.get(`${POST_DETAILS_ENDPOINT}/${id}`).then(response => {
                console.log(response.data);
                //pasamos el response a la constante que almacena los posts
                setPost(response.data);
            }).catch(e => {
                //En caso de q el post no se pueda recuperar porq ya expiro o es privado
                //Direccionamos a la pagina de inicio
                navigate('/')
            })
        },
        [id, navigate]
    );

  //Funcion q recibe desde el componente hijo los valores del formulario
  const editPost = async ({ title, content, expirationTime, exposureId }) => {
    //cada vez que se renderiza el formulario se limpian los errores
  const errors = {};
  setErrors(errors);

    //Validando campos
    //titulo obligatorio
    if (validator.isEmpty(title)) {
      errors.title = "El titulo es obligatorio.";
    }

    //Contenido obligatorio
    if (validator.isEmpty(content)) {
      errors.content   = "El contenido es obligatorio.";
    }

    //Comprobamos si el objeto errors no esta vacio
    if (!isObjEmpty(errors)) {
      //Si hay errores en el formulario se lo pasamos a la propiedad errors
      setErrors(errors);
      return;
    }

    console.log({title, content, expirationTime, exposureId});

    //Si el exposure es privado hacemos el expirationTime igual a cero
    expirationTime = exposureId === exposures.PRIVATE ? 0 : expirationTime;

    try{
      //Creamos el Post
      const response = await axios.put(`${UPDATE_POST_ENDPOINT}/${post.postId}` , {title, content, expirationTime, exposureId});
      //Recuperamos los Post mediante el API
      await dispatch(getUserPosts())
      //Lanzamos notificacion
      toast.info("El post se ha modificado",
        {position: "bottom-center",
          autoClose:2000
        });

        //direccionamos a la vista de detalle del post creado
        navigate('/post/'+response.data.postId)
    } catch (error) {
      //Capturamos el error en la invocacion del servicio
      setErrors({
        editPost: error.response.data.message
      })
    }
  }

  return (
    <Container className='mt-5 mb-5'>
      <Row>
        <Col sm="12" md={{ span: 10, offset: 1 }} lg={{ span: 10, offset: 1 }}>
          <Card body>
            {errors.newpost && <Alert variant='danger'>{errors.auth}</Alert>}
            <h3>Editar Post</h3>
            {post && 
             <NewPostForm   errors={errors} 
                            onSubmitCallback={editPost} 
                            pTitle={post.title}
                            pContent={post.content}
                            pExposureId={post.exposureId}
                            textButton='Editar post'>
            </NewPostForm>
            }
            
          </Card>
        </Col>
      </Row>
    </Container>
  )
}