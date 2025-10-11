import axios from "axios";

export async function createRoom(payload) {
  let access = sessionStorage.getItem("accessToken");

  try {
    const resp = await axios.post(
      "http://localhost:8000/api/v1/rooms/create",
      payload,
      {
        withCredentials: true,
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${access}`,
        },
      }
    );
    console.log(resp.data);
    //TODO
  } catch (err) {
    console.log(err);
  }
}

export async function getLocation() {
  try {
    const resp = await axios.get("http://localhost:8000/api/v1/data/location");
    return resp.data;
  } catch (err) {
    console.log("failed to get locations: ", err);
    return null;
  }
}

export async function getRooms() {
  try {
    const resp = await axios.get("http://localhost:8000/api/v1/rooms/");
    return resp.data;
  } catch (err) {
    console.log("failed to get rooms: ", err);
    return null;
  }
}
