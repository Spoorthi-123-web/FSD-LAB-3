import { Container, Form, Button } from 'react-bootstrap';

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <Container style={{ maxWidth: '600px' }}>
        <h2 className="text-center mb-4">Contact Me</h2>
        <Form>
          <Form.Group className="mb-3" controlId="contactName">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>

          <Form.Group className="mb-3" controlId="contactEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" />
          </Form.Group>

          <Form.Group className="mb-3" controlId="contactMessage">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={4} placeholder="Your message here..." />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Send Message
          </Button>
        </Form>
      </Container>
    </section>
  );
}
