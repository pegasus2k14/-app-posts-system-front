import React, { useEffect } from 'react';
import SigninForm from '../components/forms/SigninForm';
import { Alert, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import validator from 'validator';
import { isObjEmpty } from '../helpers/helpers';
import { loginUser } from '../actions/authActions';
import { useNavigate } from "react-router-dom";

export default function Signin() {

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

  //Funcion q recibe desde el componente hijo el email y password
   const login = ({email, password}) =>{
    //cada vez que se renderiza el formulario se limpian los errores
    const errors = {};
    setErrors(errors);

     //Validando campos
    //SI no es un correo electronico
    if(!validator.isEmail(email)){
      errors.email="El correo electronico es invalido";
    }
   
   //Si la contraseña esta vacia
   if(validator.isEmpty(password)){
      errors.password="La contraseña no puede estar vacia";
    }

   //Comprobamos si el objeto errors esta vacio
   if(!isObjEmpty(errors)){
     //Si hay errores en el formulario se lo pasamos a la propiedad errors
      setErrors(errors);
      return;
   }

   //Ejecutamos la accion
   dispatch(loginUser({email, password}))
           //Atrapamos el response
           .then(response=>{

           }).catch(error=>{
              setErrors({auth: "No se puede iniciar sesion con esas credenciales."});
           })


  }

  return (
    <Container className='mt-5'>
      <Row>
        <Col sm="12" md={{span: 8, offset: 2}} lg={{span:6, offset: 3}}>
          <Card body>
            {errors.auth && <Alert variant='danger'>{errors.auth}</Alert>}
            <h3>Iniciar sesion</h3>
            <SigninForm errors={errors} onSubmitCallback={login}></SigninForm>   
            <div className='mt-4'>
              <Link to={"/signup"}>No tienes una cuenta? Registrate aqui</Link>
            </div>
          </Card> 
        </Col>
      </Row>
    </Container>
  )
}
