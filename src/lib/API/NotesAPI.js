import { NoteApi } from "../constans/mainapi";

export async function addNoteApi(title, content) {
  try {
    const token = localStorage.getItem("token");
    const res = await NoteApi.post(
      "/",
      { title, content },
      {
        headers: { token: `3b8ny__${token}` },
      }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

export async function getUserNotes() {
  try {
    const token = localStorage.getItem("token");
    const { data } = await NoteApi.get("/allNotes", {
      headers: { token: `3b8ny__${token}` },
    });
    return data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

export async function updateNoteApi(id, title, content) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await NoteApi.put(
      `/${id}`,
      { title, content },
      {
        headers: { token: `3b8ny__${token}` },
      }
    );
    return data;
  } catch (err) {
    throw err.response?.data || err;
  }
}

export async function deleteNoteApi(id) {
  try {
    const token = localStorage.getItem("token");
    const { data } = await NoteApi.delete(`/${id}`, {
      headers: { token: `3b8ny__${token}` },
    });
    return data;
  } catch (err) {
    throw err.response?.data || err;
  }
}
