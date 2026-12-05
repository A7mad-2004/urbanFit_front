import axios from "axios";

// هل المستخدم مسجل دخول؟ بترجع true إذا في كوكي token صحيح
export const checkLogin = async () => {
  try {
    await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/user`, { withCredentials: true });
    return true;
  } catch {
    return false; // ما في token أو منتهي
  }
};
