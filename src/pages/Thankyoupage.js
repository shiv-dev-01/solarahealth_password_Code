// src/ThankYouPage.js
import React from "react";
import styled from "styled-components";
import { useHistory, useLocation, useNavigate } from "react-router-dom";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  padding: 20px;
  background: #f5f5f5;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 20px;
`;

const Message = styled.p`
  font-size: 1.2rem;
  color: #34495e;
  margin-bottom: 40px;
`;

const OrderDetails = styled.div`
  font-size: 1rem;
  color: #7f8c8d;
  margin-bottom: 40px;
`;

const Button = styled.button`
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  border-radius: 5px;
  transition: background 0.3s;

  &:hover {
    background: #2ecc71;
  }
`;

const ThankYouPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/dashboard");
  };

  return (
    <Container>
      <Title>Thank You for Your Purchase!</Title>
      <Message>Your order has been received and is being processed.</Message>
      <OrderDetails>
        {/* <p>Order Number: #123456</p> */}
        <p>Estimated Delivery: 3-5 business days</p>
      </OrderDetails>
      <Button onClick={handleGoHome}>Go to Homepage</Button>
    </Container>
  );
};

export default ThankYouPage;
