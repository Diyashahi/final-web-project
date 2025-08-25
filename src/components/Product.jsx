import { Card } from "react-bootstrap";
import Rating from "./Rating";
import { Link } from "react-router";

function Product({ product }) {
  return (
    <>
      <Card className="p-2 my-3">
        <Card.Img src={product.image} variant="top" />
        <Card.Body>
          <Card.Title className="product-title">
            <Link to={`/product/${product.id}`}>
              <strong>{product.name}</strong>
            </Link>
          </Card.Title>
          <Card.Text as="div">
            <Rating value={product.rating} />
          </Card.Text>
          <Card.Text as="h3">${product.price}</Card.Text>
        </Card.Body>
      </Card>
    </>
  );
}
export default Product;
