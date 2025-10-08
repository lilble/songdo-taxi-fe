import "./RoomCard.css";

function RoomCard(props) {
  return (
    <div className="roomcard">
      <div className="roomcard-top">
        <div>{props.title}</div>
        <div>인원: 1명/4명</div>
      </div>
      <div className="roomcard-mid">
        <div>{props.from}</div>
        <div>{props.to}</div>
      </div>
      <div className="roomcard-bottom">2025년 10월 8일 수요일 오후 8:10</div>
    </div>
  );
}

export default RoomCard;
