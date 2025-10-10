import "./CreateRoom.css";

import { useEffect, useState } from "react";

import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

import { createRoom, getLocation } from "../utils/room";

function CreateRoom() {
  const hourSelect = Array.from({ length: 24 }, (_, i) => String(i));
  const minuteSelect = ["00", "15", "30", "45"];

  let [title, setTitle] = useState("");
  let [fromLoc, setFromLoc] = useState("");
  let [toLoc, setToLoc] = useState("");
  let [date, setDate] = useState("");
  let [fromHour, setFromHour] = useState("0");
  let [fromMinute, setFromMinute] = useState("00");
  let [toHour, setToHour] = useState("0");
  let [toMinute, setToMinute] = useState("00");

  let [locations, setLocations] = useState({
    송도6: "송도6공구",
  }); // 일단 넣어두는 데이터

  useEffect(() => {
    async function fetchLocation() {
      let resp = await getLocation();
      setLocations(resp);
    }
    fetchLocation();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let payload = {};
    payload["title"] = title;
    payload["from_loc"] = fromLoc;
    payload["to_loc"] = toLoc;
    payload["date"] = date;
    payload["from_hour"] = fromHour;
    payload["from_minute"] = fromMinute;
    payload["to_hour"] = toHour;
    payload["to_minute"] = toMinute;
    console.log(payload);

    await createRoom(payload);
  };

  return (
    <div className="createroom">
      <h2>방 개설하기</h2>

      <Form className="form">
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>방 이름</Form.Label>
          <Form.Control
            type="text"
            placeholder="함께 택시 동승해요~"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Form.Group>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="formGridFrom">
            <Form.Label>출발지</Form.Label>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) => setFromLoc(e.target.value)}
            >
              <option>어디서 가나요?</option>
              {Object.entries(locations).map(([key, val]) => {
                return <option value={key}>{val}</option>;
              })}
            </Form.Select>
          </Form.Group>

          <Form.Group as={Col} controlId="formGridTo">
            <Form.Label>도착지</Form.Label>
            <Form.Select
              aria-label="Default select example"
              onChange={(e) => setToLoc(e.target.value)}
            >
              <option>어디서 가나요?</option>
              {Object.entries(locations).map(([key, val]) => {
                return <option value={key}>{val}</option>;
              })}
            </Form.Select>
          </Form.Group>
        </Row>

        <Form.Group className="mb-3" controlId="formDate">
          <Form.Label>날짜</Form.Label>
          <Form.Control
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formTime">
          <Form.Label>출발 시각</Form.Label>
          <Row className="mb-3">
            <Col sm={3}>
              <Form.Select
                aria-label="from Hour"
                value={fromHour}
                onChange={(e) => {
                  setFromHour(e.target.value);
                }}
              >
                {hourSelect.map((val) => {
                  return <option value={val}>{val}</option>;
                })}
              </Form.Select>
            </Col>
            <Form.Label column sm={1}>
              시
            </Form.Label>
            <Col sm={3}>
              <Form.Select
                aria-label="from Minute"
                value={fromMinute}
                onChange={(e) => {
                  setFromMinute(e.target.value);
                }}
              >
                {minuteSelect.map((val) => {
                  return <option value={val}>{val}</option>;
                })}
              </Form.Select>
            </Col>
            <Form.Label column sm={2}>
              분 이후
            </Form.Label>
          </Row>

          <Row className="mb-3">
            <Col sm={3}>
              <Form.Select
                aria-label="to Hour"
                value={toHour}
                onChange={(e) => {
                  setToHour(e.target.value);
                }}
              >
                {hourSelect.map((val) => {
                  return <option value={val}>{val}</option>;
                })}
              </Form.Select>
            </Col>
            <Form.Label column sm={1}>
              시
            </Form.Label>
            <Col sm={3}>
              <Form.Select
                aria-label="to Minute"
                value={toMinute}
                onChange={(e) => {
                  setToMinute(e.target.value);
                }}
              >
                {minuteSelect.map((val) => {
                  return <option value={val}>{val}</option>;
                })}
              </Form.Select>
            </Col>
            <Form.Label column sm={2}>
              분 이전
            </Form.Label>
          </Row>
        </Form.Group>

        <Button onClick={handleSubmit}>개설하기</Button>
      </Form>
    </div>
  );
}

export default CreateRoom;
