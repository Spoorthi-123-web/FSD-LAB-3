import { Navbar, Nav, Container } from 'react-bootstrap';

export default function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand href="#home">My Portfolio</Navbar.Brand>
        {/* We use flex-row and gap-3 to keep items side-by-side on mobile */}
        <Nav className="flex-row gap-3 ms-auto">
          <Nav.Link href="#hero">Home</Nav.Link>
          <Nav.Link href="#projects">Projects</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
