import { useState } from 'react';
import React from 'react';
import { Form, Button, Row, Col, FormGroup } from 'react-bootstrap';
import { exposures } from '../../helpers/exposures';

//Recibe dos parametros que provienen desde su componente padre src\pages\Signin.js
export default function NewPostForm({ errors, onSubmitCallback , pTitle="", pContent="", pExposureId=exposures.PUBLIC, pExpirationTime=60, textButton="Crear Post"}) {
    //Creamos componentes del formulario dandoles como valor por defecto una cadena vacia
    const [title, setTitle] = useState(pTitle);
    const [content, setContent] = useState(pContent);
    const [expirationTime, setExpirationTime] = useState(pExpirationTime);
    const [exposureId, setExposureId] = useState(pExposureId);

    //funcion lambda para el evento de enviar el formulario al componente padre
    const submitForm = (e) => {
        e.preventDefault();
        // enviamos al componente padre  src\pages\NewPost.js los campos del formulario
        onSubmitCallback({ title, content, expirationTime, exposureId });
    }

    //Formulario de Creacion de nuevos POSTs
    return (
        <Form onSubmit={submitForm}>
            <Form.Group control="title">
                <Form.Label>Titulo: </Form.Label>
                <Form.Control type="text" value={title} onChange={e => setTitle(e.target.value)}
                    placeholder='Snipet para recorrer un array' isInvalid={errors.title} />
                <Form.Control.Feedback type='invalid'>
                    {errors.title}
                </Form.Control.Feedback>
            </Form.Group>
            <Row>
                <Col md="6" xs="12">
                    <FormGroup controlId='expirationTime'>
                        <Form.Label>Tiempo de expiracion: </Form.Label>
                        <Form.Control as="select" value={expirationTime} onChange={e => setExpirationTime(e.target.value)}
                            disabled={exposureId === exposures.PRIVATE}>
                            <option value="30">30 minutos</option>
                            <option value="60">1 hora</option>
                            <option value="120">2 horas</option>
                            <option value="720">12 horas</option>
                            <option value="1440">1 dia</option>
                        </Form.Control>
                        <Form.Control.Feedback type='invalid'>
                            {errors.expirationTime}
                        </Form.Control.Feedback>
                    </FormGroup>
                </Col>
                <Col md="6" xs="12">
                <FormGroup controlId='exposureId'>
                        <Form.Label>Tipo de post: </Form.Label>
                        <div>
                            <Form.Check 
                                onChange={e => setExposureId(e.target.value)}
                                checked={exposureId === exposures.PRIVATE}
                                value={exposures.PRIVATE} 
                                inline label="Privado" 
                                name='exposureId' 
                                type='radio'>
                            </Form.Check>
                            <Form.Check 
                                onChange={e => setExposureId(e.target.value)}
                                checked={exposureId === exposures.PUBLIC} 
                                value={exposures.PUBLIC} 
                                inline label="Publico" 
                                name='exposureId' 
                                type='radio'>
                            </Form.Check>
                        </div>
                        <Form.Control.Feedback type='invalid'>
                            {errors.expirationTime}
                        </Form.Control.Feedback>
                    </FormGroup>
                </Col>
            </Row>
            <Form.Group control="content">
                <Form.Label>Contenido: </Form.Label>
                <Form.Control  as="textarea" rows={10} value={content} onChange={e => setContent(e.target.value)}
                    isInvalid={errors.content} />
                <Form.Control.Feedback type='invalid'>
                    {errors.content}
                </Form.Control.Feedback>
            </Form.Group>
            <div class="mt-3">
                <Button variant='primary' type='submit'>{textButton}</Button>
            </div>
        </Form>
    )
}
