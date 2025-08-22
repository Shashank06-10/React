import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavItem from "react-bootstrap/NavItem";
import "bootstrap/dist/css/bootstrap.min.css";
import Landing from "./Landing/Landing";
import ProductList from "./ProductList/ProductList";
import ProductDetails from "./ProductDetails/ProductDetails";
import ProductSearch from "./ProductSearch/ProductSearch";
// import "./App.css";

function App() {
  return (
    <Router>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">Shoping App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavItem eventkey={1} href="/">
                <Nav.Link as={Link} to="/">
                  Home
                </Nav.Link>
              </NavItem>
              <NavItem eventkey={1} href="/">
                <Nav.Link as={Link} to="/productsearch">
                  Search
                </Nav.Link>
              </NavItem>
              {/* <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Link</Nav.Link>             */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Define the routes */}
      <Container>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products/:cat" element={<ProductList />} />
          <Route path="/productdetail/:id" element={<ProductDetails />} />
          <Route path="/productsearch" element={<ProductSearch />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
