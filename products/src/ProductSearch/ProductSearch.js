import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
const ProductSearch = () => {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/search?q=" + searchText)
      .then((res) => res.json())
      .then((res) => setProducts(res.products));
  }, [searchText]);

  const searchHandler = (e) => {
    e.preventDefault();
    setSearchText(e.target.querySelector("input").value);
  };
  return (
    <>
      <Form onSubmit={searchHandler}>
        <Row>
          <Col>
            <Form.Control placeholder="Product" />
          </Col>
          <Col>
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Col>
        </Row>
      </Form>     
      <h1>Product Search List</h1>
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
export default ProductSearch;
