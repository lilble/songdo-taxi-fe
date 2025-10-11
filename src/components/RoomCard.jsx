import "./RoomCard.css";

function RoomCard(props) {
  return (
    <div className="roomcard">
      <div className="roomcard-top">
        <div>{props.title}</div>
        {/* TODO */}
        <div>인원: 1명/4명</div>
      </div>
      <div className="roomcard-mid">
        <div className="roomcard-mid-location">{props.from}</div>
        <div className="roomcard-mid-arrow">→</div>
        <div className="roomcard-mid-location">{props.to}</div>
      </div>
      <div className="roomcard-bottom">{props.datetime}</div>
    </div>
  );
}

export default RoomCard;
