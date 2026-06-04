import Carousel from "react-bootstrap/Carousel";
import pz1 from "../img/pz1.png";
import pz2 from "../img/pz2.png";
import pz3 from "../img/pz3.png";

const captionStyle = {
  color: "#ffffff",
  textShadow: "1px 1px 4px rgba(0,0,0,0.8)",
};

function DarkVariantExample() {
  return (
    <div style={{ backgroundColor: "#1a1a1a", padding: "16px 0" }}>
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src={pz1} alt="First slide" />
          <Carousel.Caption>
            <h5 style={captionStyle}>Pizza House</h5>
            <p style={captionStyle}>Since 2010, we've been serving the best pizza in town!</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={pz2} alt="Second slide" />
          <Carousel.Caption>
            <h5 style={captionStyle}>Pizza House</h5>
            <p style={captionStyle}>
              Experience the taste of authentic Italian pizza made with the
              freshest ingredients.
            </p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={pz3} alt="Third slide" />
          <Carousel.Caption>
            <h5 style={captionStyle}>Pizza House</h5>
            <p style={captionStyle}>
              Join us for a slice of heaven and enjoy our cozy atmosphere with
              family and friends!
            </p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default DarkVariantExample;
