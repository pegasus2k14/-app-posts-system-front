import React, { useEffect } from 'react';
import SignUpForm from '../components/forms/SignUpForm'
import { Alert, Card, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import validator from 'validator';
import { isObjEmpty } from '../helpers/helpers';
import { loginUser, registerUser } from '../actions/authActions';
import { useNavigate } from "react-router-dom";


export default function SignUp() {

  const [errors, setErrors] = useState({});
  //useDispatch() nos permite lanzar acciones
  const dispatch = useDispatch();
  //Recuperamos el usuario en sesion desde el state Global
  const loggedIn = useSelector(state => state.auth.loggedIn);
  const navigate  = useNavigate();

   //UsseFect se ejecuta cuando el componente se monta/inicia en la aplicacion
   useEffect(()=>{
      //Si el usuario esta en el sistema
      if(loggedIn){
        //direccionamos a la pagina principal
        navigate("/");
      }    

   })

  //Funcion para realizar el registro de usuario
   const register = ({email, password, firstName, lastName}) =>{
    //cada vez que se renderiza el formulario se limpian los errores
    const errors = {};
    setErrors(errors);

     //Validando campos
    //SI no es un correo electronico
    if(!validator.isEmail(email)){
      errors.email="El correo electronico es invalido";
    }
   
   //Si la contraseña esta entre el minimo y maximo de caracteres
   if(!validator.isLength(password, {min: 8, max: 30})){
      errors.password="La contraseña debe tener entre 8 y 30 caracteres";
    }
   
    //El nombre es obligatorio
    if(validator.isEmpty(firstName)){
        errors.firstName="El nombre es obligatorio.";
      }
     //El apellido es obligatorio
      if(validator.isEmpty(lastName)){
        errors.lastName="El apellido es obligatorio.";
      }
     

   //Comprobamos si el objeto errors esta vacio
   if(!isObjEmpty(errors)){
     //Si hay errores en el formulario se lo pasamos a la propiedad errors
      setErrors(errors);
      return;
    }

   //Ejecutamos la accion
  dispatch(registerUser({email, password, firstName, lastName}))
    .then(response=>{ //si la respuesta del cliente rest es valida
    //logueamos el usuario
    dispatch(loginUser({email, password}));
    }).catch(error=>{
        setErrors({registerError: error.response.data.message})
    })
  }

  return (
    <Container className='mt-5'>
      <Row>
        <Col sm="12" md={{span: 8, offset: 2}} lg={{span:6, offset: 3}}>
          <Card body>
            {errors.registerError && <Alert variant='danger'>{errors.registerError}</Alert>}
            <h3>Crear cuenta</h3>
            <SignUpForm errors={errors} onSubmitCallback={register}></SignUpForm>   
            <div className='mt-4'>
              <Link to={"/signin"}>Ya tienes una cuenta? Inicia sesion aqui</Link>
            </div>
          </Card> 
        </Col>
      </Row>
    </Container>
  )
}
