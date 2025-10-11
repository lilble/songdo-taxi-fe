import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

import { checkuser, login } from "../utils/user.js";

function Login(props) {
  let navigate = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resp = await login(email, password);
    if (resp) {
      const data = await checkuser();
      props.setUser(data);
      navigate("/");
    } else {
      console.log("login fail");
    }
  };

  return (
    <div style={{ margin: 20 }}>
      <h2>로그인</h2>
      <Form>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>이메일</Form.Label>
          <Form.Control
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>비밀번호</Form.Label>
          <Form.Control
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit" onClick={handleSubmit}>
          로그인
        </Button>
      </Form>

      <div style={{ marginTop: 60 }}>
        <div style={{ marginBottom: 10 }}>아직 계정이 없나요?</div>
        <Button
          variant="secondary"
          onClick={() => {
            navigate("/signup");
          }}
        >
          회원가입하기
        </Button>
      </div>
    </div>
  );
}

export default Login;
