import { AuthApi } from "../constans/auth";

export async function signUp(data) {
  try {
    const res = await AuthApi.post("/signup", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

export async function logIn(data) {
  try {
    const res = await AuthApi.post("/signin", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}
