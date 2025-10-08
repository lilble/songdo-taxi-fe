import "./Home.css";
import { useNavigate } from "react-router-dom";

import RoomCard from "../components/RoomCard";
import Button from "react-bootstrap/Button";

function Home() {
  let navigate = useNavigate();

  let data = [
    {
      title: "여행을 떠나요",
      from_loc: "청라국제도시역",
      to_loc: "인천대입구역",
    },
    {
      title: "택시로만 갈래요",
      from_loc: "송도크리스탈자이",
      to_loc: "인천대입구역",
    },
    {
      title: "택시 타고 가자",
      from_loc: "인천대입구역",
      to_loc: "광명역",
    },
  ];

  return (
    <>
      <div className="main-bg">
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
      </div>
      <div>
        {data.map((room, i) => {
          return (
            <RoomCard
              key={i}
              title={room.title}
              from={room.from_loc}
              to={room.to_loc}
            />
          );
        })}
      </div>
    </>
  );
}

export default Home;
