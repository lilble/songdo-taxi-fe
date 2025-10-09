/* eslint-disable */

import "./App.css";
import { useState, useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import axios from "axios";

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";

function App() {
  let navigate = useNavigate();
  let [user, setUser] = useState(null);

  useEffect(() => {
    let access = sessionStorage.getItem("accessToken");
    axios
      .get("http://localhost:8000/api/v1/users/", {
        withCredentials: true,
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${access}`,
        },
      })
      .then((resp) => {
        setUser(resp.data);
      })
      .catch((err) => {
        console.log("Please log in!", err.response.data);
      });
  }, []);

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
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home user={user} />}></Route>
        <Route path="/search" element={<Home user={user} />}></Route>
        <Route path="/create" element={<Home user={user} />}></Route>
        <Route path="/myroom" element={<Home user={user} />}></Route>
        <Route path="/mypage" element={<Home user={user} />}></Route>
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </>
  );
}

export default App;
