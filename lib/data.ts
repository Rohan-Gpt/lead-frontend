import axios from "axios";

export async function getBuilders() {
  try {
    const builders = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/leaderboard`
    );
    return builders.data ?? [];
  } catch (e) {
    return [];
  }
}
