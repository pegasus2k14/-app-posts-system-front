import SigninForm from '../components/forms/SigninForm'
import { Alert, Card, Col, Container, Row } from 'react-bootstrap'
import { useState } from 'react';
import { isObjEmpty } from '../helpers/helpers';
import { useNavigate } from "react-router-dom";
import NewPostForm from '../components/forms/NewPostForm';
import validator from 'validator';
import { exposures } from '../helpers/exposures';
import { CREATE_POST_ENDPOINT } from '../helpers/endpoints';
import axios from 'axios';
import { toast } from 'react-toastify';
import { getUserPosts } from '../actions/postAction';
import { useDispatch } from 'react-redux';

export default function NewPost() {

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  //Funcion q recibe desde el componente hijo los valores del formulario
  const createPost = async ({ title, content, expirationTime, exposureId }) => {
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

    console.log({title, content, expirationTime, exposureId})

    //Si el exposure es privado hacemos el expirationTime igual a cero ---------
    expirationTime = exposureId === exposures.PRIVATE ? 0 : expirationTime;

    try{
      //Creamos el Post
      const response = await axios.post(CREATE_POST_ENDPOINT, {title, content, expirationTime, exposureId});
      //Recuperamos los Post mediante el API
      await dispatch(getUserPosts())
      //Lanzamos notificacion
      toast.info("El post se ha creado",
        {position: "bottom-center",
          autoClose:2000
        });

        //direccionamos a la vista de detalle del post creado
        navigate('/post/'+response.data.postId)
    } catch (error) {
      //Capturamos el error en la invocacion del servicio
      setErrors({
        newpost: error.response.data.message
      })
    }
  }

  return (
    <Container className='mt-5 mb-5'>
      <Row>
        <Col sm="12" md={{ span: 10, offset: 1 }} lg={{ span: 10, offset: 1 }}>
          <Card body>
            {errors.newpost && <Alert variant='danger'>{errors.auth}</Alert>}
            <h3>Crear Post</h3>
            <NewPostForm errors={errors} onSubmitCallback={createPost}></NewPostForm>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}