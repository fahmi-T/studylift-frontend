import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "../css/funds.css";

export default function Funds() {
  const funds = [
    {
      title: "Education Fund",
      amount: "₹25,000",
      desc: "Helping students access quality education."
    },
    {
      title: "Medical Fund",
      amount: "₹40,000",
      desc: "Supporting critical medical treatments."
    },
    {
      title: "Food Fund",
      amount: "₹18,000",
      desc: "Providing meals to those in need."
    }
  ];

  return (
    <div className="funds">
      <Container>
        <div className="section-header text-center">
          <h3>Our Funds</h3>
          <h2>Donate for a Cause</h2>
        </div>

        <Row className="g-4">
          {funds.map((fund, index) => (
            <Col key={index} lg={4} md={6}>
              <Card className="fund-card h-100">
                <Card.Body>
                  <Card.Title>{fund.title}</Card.Title>
                  <h4 className="fund-amount">{fund.amount}</h4>
                  <Card.Text>{fund.desc}</Card.Text>
                  <Button variant="warning" className="fund-btn">
                    Donate Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
