import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { POST_DETAILS_ENDPOINT } from '../helpers/endpoints';
import axios from 'axios';
import moment from 'moment';
import { Button, Card } from 'react-bootstrap';
import { Prism as SyntaxHighLighter } from 'react-syntax-highlighter';
import { toast } from 'react-toastify';
import { downloadTextAsFile } from '../helpers/helpers';

export default function PostDetails() {
    //Con esto estamos guardando el id de post que viene en la URL
    const { id } = useParams();
    //para guardar el post en el state del componente
    const [post, setPost] = useState(null);
    const navigate = useNavigate();

    //Manejar copia al porta papeles
    const handleCopy = () =>{
        navigator.clipboard.writeText(post.content);
        toast.info("Copiado al porta papeles del navegador",
            {position: "bottom-center",
            autoClose:2000
            }
        )
    }

    //Recuperamos el Post desde el API mediante el Id
    //invocamos nuestro microservicio
    useEffect(
        () => {
            //Invocamos al endpoint
            console.log("ID: " + id);
            axios.get(`${POST_DETAILS_ENDPOINT}/${id}`).then(response => {
                console.log(response.data);
                //pasamos el response a la constante que almacena los posts
                setPost(response.data);
                console.log(post);
            }).catch(e => {
                //En caso de q el post no se pueda recuperar porq ya expiro o es privado
                //Direccionamos a la pagina de inicio
                navigate('/')
            })
        },
        [id, navigate, post]
    );




    return (
        <div className='pb-4'>
            {
                post && (
                    <React.Fragment>
                        <div className="container-fluid text-sm-center p-5 bg-light">
                            <h1>{post.title}</h1>
                            <p>Creado por {post?.user?.firstName}, {moment(post.createdAt).fromNow()}</p>
                        </div>
                        <Card>
                            <Card.Header>
                                <Button variant='primary' className='mx-2' size='sm' onClick={() => {downloadTextAsFile(post.postId, post.content) }}>Descargar</Button>
                                <Button variant='primary' size='sm' onClick={handleCopy}>Copiar al portapapeles</Button>
                            </Card.Header>
                            <Card.Body>
                                <SyntaxHighLighter showLineNumbers={true}>
                                {post.content}
                                </SyntaxHighLighter>
                            </Card.Body>
                        </Card>
                    </React.Fragment>
                )
            }
        </div>
    )
}
