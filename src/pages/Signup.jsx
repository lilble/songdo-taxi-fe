import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Form from "react-bootstrap/Form";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";

import { signup } from "../utils/user.js";

function Signup(props) {
  let navigate = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [lastName, setLastName] = useState("");
  let [firstName, setFirstName] = useState("");
  let [nickName, setNickName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resp = await signup(email, password, lastName, firstName, nickName);
    if (resp) {
      navigate("/");
    } else {
      console.log("Signup fail");
    }
  };

  return (
    // TODO: 이미 로그인 되어있으면 마이페이지로 리다이렉트
    <div style={{ margin: 20 }}>
      <h2>회원가입</h2>
      <Form>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>이메일</Form.Label>
          <Form.Control
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label>비밀번호</Form.Label>
          <Form.Control
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Row className="mb-3">
          <Col>
            <Form.Label>성</Form.Label>
            <Form.Control
              type="text"
              placeholder="홍"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Col>
          <Col>
            <Form.Label>이름</Form.Label>
            <Form.Control
              type="text"
              placeholder="길동"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="nickname">
          <Form.Label>별명</Form.Label>
          <Form.Control
            type="text"
            placeholder="행복한 수달"
            value={nickName}
            onChange={(e) => setNickName(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" type="submit" onClick={handleSubmit}>
          회원가입
        </Button>
      </Form>
    </div>
  );
}

export default Signup;
