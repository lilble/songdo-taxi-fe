import "./RoomModal.css";

import { useNavigate } from "react-router-dom";

import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

import { formatKoreanDateTime } from "../utils/util.js";

function RoomModal(props) {
  let navigate = useNavigate();

  let locations = props.locations;
  let room = props.room;

  return (
    <Card className="roommodal">
      <Card.Body>
        <Card.Title className="roommodal-top">{room.title}</Card.Title>
        <Row className="roommodal-mid">
          <Col sm={5} xs={5}>
            <div className="light-text">출발지</div>
            <div className="bold-text">{locations[room.from_loc]}</div>
          </Col>
          <Col sm={2} xs={2}>
            →
          </Col>
          <Col sm={5} xs={5}>
            <div className="light-text">도착지</div>
            <div className="bold-text">{locations[room.to_loc]}</div>
          </Col>
        </Row>
        <div className="roommodal-bottom">
          <div className="light-text">출발 시각 & 날짜</div>
          <div>{formatKoreanDateTime(room.time_from)}</div>
        </div>
        {props.user ? (
          <Button>참여하기</Button>
        ) : (
          <Button
            onClick={() => {
              navigate("/login");
              props.setShowRoomModal(false);
            }}
          >
            로그인 후 참여하기
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}

export default RoomModal;
