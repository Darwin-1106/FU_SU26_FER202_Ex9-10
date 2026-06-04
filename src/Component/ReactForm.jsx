import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import "./ReactForm.css";

function ReactForm() {
  return (
    <section className="form-section">
      <Container>
        <h2 className="form-title">Book Your Table</h2>
        <Form>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Your Name *"
              />
            </Col>
            <Col md={4}>
              <Form.Control
                type="email"
                placeholder="Your Email *"
              />
            </Col>
            <Col md={4}>
              <Form.Select>
                <option value="">Select a Service</option>
                <option value="dine-in">Dine In</option>
                <option value="takeaway">Takeaway</option>
                <option value="delivery">Delivery</option>
              </Form.Select>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder="Please write your comment"
              />
            </Col>
          </Row>
          <Button type="submit" className="form-submit-btn">
            Sen Message
          </Button>
        </Form>
      </Container>
    </section>
  );
}

export default ReactForm;
