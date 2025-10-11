import axios from "axios";

export async function checkuser() {
  let access = sessionStorage.getItem("accessToken");

  try {
    const resp = await axios.get("http://localhost:8000/api/v1/users/", {
      withCredentials: true,
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${access}`,
      },
    });
    return resp.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function login(email, password) {
  try {
    const resp = await axios.post(
      "http://localhost:8000/api/v1/users/login",
      {
        email: email,
        password: password,
      },
      { withCredentials: true }
    );
    console.log(resp);
    sessionStorage.setItem("accessToken", resp.data.access_token);
    return resp;
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function signup(email, password, lastName, firstName, nickName) {
  try {
    const resp = await axios.post(
      "http://localhost:8000/api/v1/users/signup",
      {
        email: email,
        password: password,
        first_name: firstName,
        last_name: lastName,
        nick_name: nickName,
      },
      { withCredentials: true }
    );
    console.log(resp);
    return resp;
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function logout() {
  sessionStorage.removeItem("accessToken");
  try {
    const resp = await axios.post(
      "http://localhost:8000/api/v1/users/logout",
      {},
      {
        withCredentials: true,
      }
    );
    console.log("로그아웃 성공: ", resp.data);
  } catch (err) {
    console.log("로그아웃 실패: ", err);
  }
}
