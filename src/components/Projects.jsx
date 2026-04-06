import { Container, Row, Col, Card } from 'react-bootstrap';

export default function Projects() {
  const projectList = [
    {
      id: 1,
      title: 'E-Commerce App',
      description: 'A full-stack e-commerce application with React and Node.js.',
      img: 'https://via.placeholder.com/300x200?text=E-Commerce'
    },
    {
      id: 2,
      title: 'Task Manager',
      description: 'A simple task management tool built using React.',
      img: 'https://via.placeholder.com/300x200?text=Task+Manager'
    },
    {
      id: 3,
      title: 'Portfolio Site',
      description: 'This very portfolio site built with React Bootstrap.',
      img: 'https://via.placeholder.com/300x200?text=Portfolio'
    }
  ];

  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-4">My Projects</h2>
        <Row className="g-4">
          {projectList.map((project) => (
            <Col xs={12} md={6} lg={4} key={project.id}>
              <Card className="h-100 project-card shadow-sm border-0">
                <Card.Img variant="top" src={project.img} />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text className="text-muted">{project.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
