import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Badge from "react-bootstrap/Badge";
const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [error, setError] = useState(false);
  useEffect(() => {
    try {
      fetch("https://dummyjson.com/products/" + id)
        .then((res) => {
          if (res.ok) {
            setError(false);
            return res.json();
          } else {
            setError(true);
            console.log("Error fetching data:");
          }
        })
        .then((res) => setProduct(res));
    } catch (err) {
      // Handle errors here
      console.log("Error fetching data:", err);
    }
  }, []);
  if (error)
    return (
      <Row>
        <h1>Product not found</h1>
      </Row>
    );
  return (
    <Row style={{ marginTop: "2rem" }}>
      <Col md={4}>
        <Card>
          <Card.Header>
            <h1>{product.title}</h1>
          </Card.Header>
          <Card.Img variant="top" src={product.thumbnail} />
          <Card.Body>
            <Card.Text>
              <p>
                <strong>Description :</strong>
              </p>
              {product.description}
            </Card.Text>
          </Card.Body>
          <ListGroup className="list-group-flush">
            <ListGroup.Item>
              <h4>
                Price : <Badge bg="success">{product.price}</Badge>
              </h4>
            </ListGroup.Item>
            <ListGroup.Item>
              Rating : <Badge bg="primary">{product.rating}</Badge>
            </ListGroup.Item>
            <ListGroup.Item>
              Stock : <Badge bg="info">{product.stock}</Badge>
            </ListGroup.Item>
            <ListGroup.Item>
              Discoun percentage :{" "}
              <Badge bg="info">{product.discountPercentage}</Badge>
            </ListGroup.Item>
            <ListGroup.Item>{product.category}</ListGroup.Item>
            <ListGroup.Item>{product?.tags?.join()}</ListGroup.Item>
            <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
      <Col>
        <Card  md={3}>         
          <Card.Body>
            <Card.Title>
              <p>
                <strong>Reviews :</strong>
              </p>
            </Card.Title>
            {product?.reviews?.map((review) => (
              <Card.Text>
                <p>
                  Rating : <Badge bg="info">{review.rating}</Badge>
                </p>
                <p>
                  Comment : <Badge bg="info">{review.comment}</Badge>
                </p>
              </Card.Text>
            ))}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default ProductDetails;
