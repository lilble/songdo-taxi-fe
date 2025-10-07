/* eslint-disable */

import "./App.css";
import { useState } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import Home from "./pages/Home.jsx";

function App() {
  let navigate = useNavigate();

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand>Songdo TAXI</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link
              onClick={() => {
                navigate("/");
              }}
            >
              홈
            </Nav.Link>
            <Nav.Link
              onClick={() => {
                navigate("/search");
              }}
            >
              검색
            </Nav.Link>
            <Nav.Link
              onClick={() => {
                navigate("/create");
              }}
            >
              개설
            </Nav.Link>
            <Nav.Link
              onClick={() => {
                navigate("/myroom");
              }}
            >
              내 방
            </Nav.Link>
            <Nav.Link
              onClick={() => {
                navigate("/mypage");
              }}
            >
              마이페이지
            </Nav.Link>
            <Nav.Link
              onClick={() => {
                navigate("/login");
              }}
            >
              로그인
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/search" element={<Home />}></Route>
        <Route path="/create" element={<Home />}></Route>
        <Route path="/myroom" element={<Home />}></Route>
        <Route path="/mypage" element={<Home />}></Route>
        <Route path="/login" element={<Home />}></Route>
      </Routes>
    </>
  );
}

export default App;
