import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import "./ReactCard.css";
import pz1 from "../img/pz1.png";
import pz2 from "../img/pz2.png";
import pz3 from "../img/pz3.png";
import pz4 from "../img/pz4.png";

function CardExample() {
  return (
    <section className="menu-section">
      <Container>
        <h2 className="menu-title">Our Menu</h2>
        <Row xs={1} sm={2} md={4} className="g-3">

          <Col>
            <Card className="menu-card">
              <span className="menu-badge">SALE</span>
              <Card.Img variant="top" src={pz1} className="menu-card-img" />
              <Card.Body className="menu-card-body">
                <Card.Title className="menu-card-title">Margherita Pizza</Card.Title>
                <Card.Text>
                  <span className="menu-old-price">$40.00</span>
                  <span className="menu-new-price">$24.00</span>
                </Card.Text>
                <Button className="menu-buy-btn">Buy</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="menu-card">
              <Card.Img variant="top" src={pz2} className="menu-card-img" />
              <Card.Body className="menu-card-body">
                <Card.Title className="menu-card-title">Mushroom Pizza</Card.Title>
                <Card.Text>
                  <span className="menu-price-only">$23.00</span>
                </Card.Text>
                <Button className="menu-buy-btn">Buy</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="menu-card">
              <span className="menu-badge">NEW</span>
              <Card.Img variant="top" src={pz3} className="menu-card-img" />
              <Card.Body className="menu-card-body">
                <Card.Title className="menu-card-title">Hawaiian Pizza</Card.Title>
                <Card.Text>
                  <span className="menu-price-only">$30.00</span>
                </Card.Text>
                <Button className="menu-buy-btn">Buy</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="menu-card">
              <span className="menu-badge">SALE</span>
              <Card.Img variant="top" src={pz4} className="menu-card-img" />
              <Card.Body className="menu-card-body">
                <Card.Title className="menu-card-title">Pesto Pizza</Card.Title>
                <Card.Text>
                  <span className="menu-old-price">$50.00</span>
                  <span className="menu-new-price">$35.00</span>
                </Card.Text>
                <Button className="menu-buy-btn">Buy</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default CardExample;