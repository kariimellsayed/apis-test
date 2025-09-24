// Fixtures
import api from "./api";

// fixtures بتاريخ ثابت (زي اللي انت بعتّه)
export async function getFixturesForDate() {
  try {
    const res = await api.get("/fixtures", {
      params: { date: "2025-09-24" }, // static date
    });
    return res.data?.response ?? [];
  } catch (error) {
    console.error("Error fetching fixtures:", error);
    return [];
  }
}
