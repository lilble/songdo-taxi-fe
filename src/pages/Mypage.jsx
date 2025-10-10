import "./Mypage.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Button from "react-bootstrap/Button";

import { logout } from "../utils/user.js";

function Mypage(props) {
  let navigate = useNavigate();

  const handleLogout = async () => {
    logout();
  };

  return (
    <div className="mypage">
      <h2>마이페이지</h2>
      {props.user ? (
        <div className="mypage-userinfo">
          <h4>
            {props.user.last_name}
            {props.user.first_name}
          </h4>
          <span>이메일 : {props.user.email}</span>
          <span>별명 : {props.user.email}</span>
          <Button variant="secondary" onClick={handleLogout}>
            로그아웃
          </Button>
        </div>
      ) : (
        <div className="needlogin">
          <span className="needlogin-text">로그인이 필요한 서비스입니다</span>
          <Button
            variant="primary"
            onClick={() => {
              navigate("/login");
            }}
          >
            로그인
          </Button>
        </div>
      )}
      <div className="mypage-menu">
        <span>🔔 공지사항</span>
        <span>💬 문의하기</span>
        <span>📔 이용 약관</span>
        <span>📔 개인정보 처리방침</span>
        <span>👩🏻‍💻 만든 사람</span>
      </div>
    </div>
  );
}

export default Mypage;
