import "./RoomCard.css";

import { formatKoreanDateTime } from "../utils/util.js";

function RoomCard(props) {
  let room = props.room;
  let locations = props.locations;

  return (
    <div
      className="roomcard"
      onClick={() => {
        props.onRoomCardClick(room);
      }}
    >
      <div className="roomcard-top">
        <div>{room.title}</div>
        {/* TODO */}
        <div>인원: 1명/4명</div>
      </div>
      <div className="roomcard-mid">
        <div className="roomcard-mid-location">{locations[room.from_loc]}</div>
        <div className="roomcard-mid-arrow">→</div>
        <div className="roomcard-mid-location">{locations[room.to_loc]}</div>
      </div>
      <div className="roomcard-bottom">
        {formatKoreanDateTime(room.time_from)}
      </div>
    </div>
  );
}

export default RoomCard;
