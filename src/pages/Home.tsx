import { useEffect } from "react";
import { getFixturesForDate } from "../api/football";

const Home = () => {
  // Get All Matches
  const getAllMatchesToday = async () => {
    const data = await getFixturesForDate();
    console.log(data);
  };

  // Render All Matches
  useEffect(() => {
    getAllMatchesToday();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-200 text-center">
      <h1 className="text-center font-semibold underline text-4xl">
        Welcome in Home Page
      </h1>
    </div>
  );
};

export default Home;
