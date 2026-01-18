import React from 'react'
import { Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom'
import { logoutUser } from '../actions/authActions';

export default function Navigation() {
  //Recuperamos la variable loggedIn desde el state global
  const loggedIn = useSelector(state => state.auth.loggedIn);
  //Recuperamos el usuario desde el state Global
  const user = useSelector(state => state.auth.user);
  //recuperamos dispatch
  const dispatch = useDispatch();


  return (
    <Navbar bg='dark' variant='dark' expand="lg">
      <Navbar.Brand as={NavLink} to={'/'}>React Java</Navbar.Brand>
      <Navbar.Toggle aria-controls='main-menu'></Navbar.Toggle>
      <Navbar.Collapse id='main-menu'>
        <Nav className='mr-auto'>
          {loggedIn && <Nav.Link as={NavLink} to={'/newPost'}>Create Post</Nav.Link>}
        </Nav>
        <Nav>
          {!loggedIn ? (
            <React.Fragment>
              <Nav.Link as={NavLink} to={'/signup'}>Crear cuenta</Nav.Link>
              <Nav.Link as={NavLink} to={'/signin'}>Iniciar Sesion</Nav.Link>
            </React.Fragment>) :
            <NavDropdown title={user.sub} id='menu-dropdown'>
              <NavDropdown.Item as={NavLink} to={'/posts'}>Mis Posts</NavDropdown.Item>
              <NavDropdown.Item onClick={() => dispatch(logoutUser())}>Cerrar sesion</NavDropdown.Item>
            </NavDropdown>}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  )
}
