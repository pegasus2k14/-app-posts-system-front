import { useState } from 'react';
import React from 'react';
import { Form, Button } from 'react-bootstrap';

//Recibe dos parametros que provienen desde su componente padre src\pages\Signin.js
export default function SigninForm({ errors, onSubmitCallback }) {
   //Creamos componentes del formulario dandoles como valor por defecto una cadena vacia
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");

   //funcion lambda para el evento de enviar el formulario
   const submitForm = (e) => {
      e.preventDefault();
      // enviamos al componente padre  src\pages\Signin.js el email y la contraseña
      onSubmitCallback({ email, password });


   }
   return (
      <Form onSubmit={submitForm}>
         <Form.Group control="email">
            <Form.Label>Correo electronico: </Form.Label>
            <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)}
               placeholder='Email' isInvalid={errors.email} />
            <Form.Control.Feedback type='invalid'>
               {errors.email}
            </Form.Control.Feedback>
         </Form.Group>

         <Form.Group control="password">
            <Form.Label>Contraseña: </Form.Label>
            <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)}
               placeholder='Contraseña' isInvalid={errors.password} />
            <Form.Control.Feedback type='invalid'>
               {errors.password}
            </Form.Control.Feedback>
         </Form.Group>
         <div class="mt-3">
            <Button variant='primary' type='submit'>Iniciar sesion</Button>
         </div>
      </Form>
   )
}
