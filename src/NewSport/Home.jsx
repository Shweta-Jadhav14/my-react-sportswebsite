import React, { useState } from "react";
import "./Home.css";

const Home = () => {
  const [liked, setLiked] = useState([false, false, false]);

  const toggleLike = (index) => {
    const updatedLikes = [...liked];
    updatedLikes[index] = !updatedLikes[index];
    setLiked(updatedLikes);
  };

  const sports = [
    {
      name: "Football", img: "/images/football.webp"
    },
    {
      name: "Basketball",
      img: "/images/basketball-ball.webp",
    },
    {
      name: "Cricket",
      img: "/images/Cricket.jpg"
      
    },
     {
      name: "Hockey",
      img: "/images/Hockey.jpg"
    },
     {
      name: "Badminton",
      img: "/images/badminton.webp"
    },
     {
      name: "Boxing",
      img: "/images/boxing.jpg"
    },
     {
      name: "Table Tennis",
      img: "/images/tennis.jpg"
    },
     {
      name: "Surfing",
      img: "/images/Surfing.jpg"
    },
     {
      name: "Skiing",
      img: "/images/skiing.jpg"
    },
     {
      name: "Billiards",
      img: "/images/table.jpg"
    },
  ];

  return (
    <div className="home-container">
      <h2 className="home-title">Popular Sports</h2>
      <div className="card-container">
        {sports.map((sport, index) => (
          <div className="card" key={index}>
            <img src={sport.img} alt={sport.name} className="card-img" />
            <h3 className="card-title">{sport.name}</h3>
            <button
              className={`like-btn ${liked[index] ? "liked" : ""}`}
              onClick={() => toggleLike(index)}
            >
              {liked[index] ? "❤️ Liked" : "🤍 Like"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
