import React from 'react'
import { Card, Badge, Button } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import moment from 'moment';
import { exposures } from '../../helpers/exposures';
import DeleteButtons from './buttons/DeleteButtons';

export default function Post({ post, renderControls }) {
  return (
    <Card className='mb-4'>
      {renderControls && 
      <Card.Header className='d-flex  justify-content-between'>
        <div>
          <Badge bg="secondary"   className='mr-2'>
            {post.exposure.type}
          </Badge>
          {post.expired && post.exposure.id === exposures.PUBLIC && <Badge bg="danger" className='mr-2'>
            Expiro
          </Badge>}
        </div>
        <div>
            <Button bg="primary" size='sm' className='me-2' as={NavLink} to={`/editpost/${post.postId}`}>Editar</Button>
            <DeleteButtons postId={post.postId} title =  {post.title}></DeleteButtons>
        </div>
      </Card.Header>}
      
      <Card.Body>
        <Card.Title>
          <Link to={`/post/${post.postId}`}>{post.title}</Link>
        </Card.Title>
        <Card.Text>
          Creado por {post.user.firstName}, {moment(post.createdAt).fromNow()}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}
