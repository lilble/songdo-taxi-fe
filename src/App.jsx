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
import Mypage from "./pages/Mypage.jsx";
import CreateRoom from "./pages/CreateRoom.jsx";
import Signup from "./pages/Signup.jsx";
import RoomModal from "./components/RoomModal.jsx";

import { checkuser } from "./utils/user.js";
import { getLocation, getRooms } from "./utils/room.js";

function App() {
  let navigate = useNavigate();

  let [user, setUser] = useState(null);
  let [locations, setLocations] = useState({
    송도6: "송도6공구", // 일단 넣어두는 데이터
  });
  let [rooms, setRooms] = useState();

  let [showRoomModal, setShowRoomModal] = useState(false);
  let [selectedRoom, setSelectedRoom] = useState();

  // 데이터 가져오기
  useEffect(() => {
    // 유저 데이터 가져오기
    async function fetchUser() {
      let userdata = await checkuser();
      setUser(userdata);
    }
    // 택시 승강장 위치들 가져오기
    async function fetchLocation() {
      let resp = await getLocation();
      setLocations(resp);
    }
    // 방들 데이터 가져오기
    async function fetchRooms() {
      let resp = await getRooms();
      setRooms(resp);
    }

    fetchUser();
    fetchLocation();
    fetchRooms();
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
        <Route
          path="/"
          element={
            <Home
              user={user}
              rooms={rooms}
              locations={locations}
              onRoomCardClick={(room) => {
                setShowRoomModal(!showRoomModal);
                setSelectedRoom(room);
              }}
            />
          }
        />
        <Route path="/search" element={<Home user={user} />} />
        <Route path="/create" element={<CreateRoom locations={locations} />} />
        <Route path="/myroom" element={<Home user={user} />} />
        <Route path="/mypage" element={<Mypage user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {showRoomModal ? (
        <RoomModal
          room={selectedRoom}
          user={user}
          setShowRoomModal={setShowRoomModal}
          locations={locations}
        />
      ) : null}
    </>
  );
}

export default App;
