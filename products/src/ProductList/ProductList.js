import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
const ProductList = () => {
  const { cat } = useParams();

  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/" + cat)
      .then((res) => res.json())
      .then((res) => setProducts(res.products));
  }, []);
  return (
    <>
      <h1>Product List</h1>
      <Row>
        {products.map((pro, i) => (
          <Col key={pro.id}>
            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={pro.thumbnail} />
              <Card.Body>
                <Card.Title>{pro.title}</Card.Title>
                <Card.Text>{pro.description}</Card.Text>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <Card.Link
                      key={i}
                      as={Link}
                      to={`/productdetail/${pro.id}`}
                    >
                      more details
                    </Card.Link>
                  </ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ProductList;
