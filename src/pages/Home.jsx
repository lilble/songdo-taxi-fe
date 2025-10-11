import "./Home.css";
import { useNavigate } from "react-router-dom";

import RoomCard from "../components/RoomCard";
import Button from "react-bootstrap/Button";

function Home(props) {
  let navigate = useNavigate();

  return (
    <>
      <div className="main-bg">
        {props.user ? (
          <div className="main-text">
            안녕하세요 {`${props.user.last_name}${props.user.first_name}`}님,
            <br></br> 오늘도 즐거운 택시 동승 되세요!
          </div>
        ) : (
          <>
            <div className="main-text">
              송도인을 위한 택시 동승자 모집 서비스입니다!
            </div>
            <Button
              variant="primary"
              onClick={() => {
                navigate("/login");
              }}
            >
              로그인하기
            </Button>
          </>
        )}
      </div>
      <div>
        {props.rooms ? (
          props.rooms.map((room, i) => {
            return (
              <RoomCard
                key={room.public_ref}
                onRoomCardClick={props.onRoomCardClick}
                room={room}
                locations={props.locations}
              />
            );
          })
        ) : (
          <></>
        )}
      </div>
    </>
  );
}

export default Home;
