import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";

const Landing = () => {
  const [categories, setcCategories] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((res) => setcCategories(res));
  }, []);
  return (
    <>
      <h1>Langing page</h1>
      <Row>
        {categories.map((cat, i) => (
          <Col key={i}>
            <Card style={{ width: "18rem" }}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <Card.Link key={i} as={Link} to={`/products/${cat.slug}`}>
                    {cat.name}
                  </Card.Link>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Landing;
