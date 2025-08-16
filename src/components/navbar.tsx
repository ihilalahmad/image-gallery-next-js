'use client';

import Link from 'next/link';
import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { usePathname } from 'next/navigation';

const NavBar = () => {
  const pathname = usePathname();

  return (
    <Navbar
      bg='primary'
      variant='dark'
      sticky='top'
      expand='sm'
      collapseOnSelect
    >
      <Container>
        <Navbar.Brand as={Link} href='/'>
          Image Gallery
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='main-navbar' />
        <Navbar.Collapse id='main-navbar'>
          <Nav>
            <Nav.Link
              as={Link}
              href='/static-image'
              active={pathname === '/static-image'}
            >
              Static Image
            </Nav.Link>
            <Nav.Link
              as={Link}
              href='/dynamic-image'
              active={pathname === '/dynamic-image'}
            >
              Dynamic Image
            </Nav.Link>
            <Nav.Link
              as={Link}
              href='/incremental-static-regeneration'
              active={pathname === '/incremental-static-regeneration'}
            >
              Incremental Static Regeneration
            </Nav.Link>
            <Nav.Link as={Link} href='/search' active={pathname === '/search'}>
              Search
            </Nav.Link>
            <NavDropdown title='Topics' id='topics-dropdown'>
              <NavDropdown.Item as={Link} href='/topics/health'>
                Health
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href='/topics/fitness'>
                Fitness
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href='/topics/coding'>
                Coding
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href='/topics/car'>
                Car
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href='/topics/cat'>
                Cat
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href='/topics/dog'>
                Dog
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
