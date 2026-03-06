import React from "react";

import img1 from "../assets/images/taskaree.png";
import img2 from "../assets/images/stranger-things.png";
import img3 from "../assets/images/tere-ishk-mein.png";
import img4 from "../assets/images/kapil-show.png";
import img5 from "../assets/images/royal-rumble.png";
import img6 from "../assets/images/dhurandhar.png";
import img7 from "../assets/images/akhanda.png";
import img8 from "../assets/images/de-pyaar-de-2.png";
import img9 from "../assets/images/jolly-llb-3.png";
import img10 from "../assets/images/haq.png";

function Top10() {
  const movies = [
    img1, img2, img3, img4, img5,
    img6, img7, img8, img9, img10
  ];

  return (
    <section className="top10">
      <h2>Trending Top 10 in India Today</h2>

      <div className="top10-row">
        {movies.map((img, index) => (
          <div className="top-card" key={index}>
            <span>{index + 1}</span>
            <img src={img} alt="movie" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Top10;