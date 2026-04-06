import { Container, Badge } from 'react-bootstrap';

export default function Hero() {
  return (
    <section id="hero" className="bg-light py-5 mb-5 text-center">
      <Container>
        <h1 className="display-4 fw-bold">Hello, I'm a React Developer</h1>
        <p className="lead text-muted mb-4">
          Building responsive, modern web applications with React and Vite.
        </p>
        <Badge bg="primary" pill className="p-2 px-3 fs-6">Available for Hire</Badge>
      </Container>
    </section>
  );
}
