import { useState } from 'react';
import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

//Recibe dos parametros que provienen desde su componente padre src\pages\Signin.js
export default function SignUpForm({ errors, onSubmitCallback }) {
    //Creamos componentes del formulario dandoles como valor por defecto una cadena vacia
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");

    //funcion lambda para el evento de enviar el formulario
    const submitForm = (e) => {
        e.preventDefault();
        // enviamos al componente padre  src\pages\Signin.js el email y la contraseña
        onSubmitCallback({ email, password, firstName, lastName });


    }
    return (
        <Form onSubmit={submitForm}>
            <Row>
                <Col md="6" xs="12">
                    <Form.Group control="firstName">
                        <Form.Label>Nombre: </Form.Label>
                        <Form.Control type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                            placeholder='Nombre' isInvalid={errors.firstName} />
                        <Form.Control.Feedback type='invalid'>
                            {errors.firstName}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
                <Col md="6" xs="12">
                <Form.Group control="lastName">
                        <Form.Label>Apellido: </Form.Label>
                        <Form.Control type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                            placeholder='Apellido' isInvalid={errors.lastName} />
                        <Form.Control.Feedback type='invalid'>
                            {errors.lastName}
                        </Form.Control.Feedback>
                    </Form.Group>
                </Col>
            </Row>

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
                <Button variant='primary' type='submit'>Crear cuenta</Button>
            </div>
        </Form>
    )
}