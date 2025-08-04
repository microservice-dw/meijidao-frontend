import React from "react";
import heroButtonBg from "../../assets/default/Frame-1.png";
import heroButtonBgLight from "../../assets/images/heroButtonBgLight.png"
import "./button.css";

const Button = () => {
  return (

      <div
        data-aos="fade-up"
        className="bg-no-repeat mt-10 text-center mx-auto w-fit py-4 px-12 load-more-btn"
        style={{
          background: `url(${heroButtonBg})`,
          backgroundSize: "100% 100%",
        }}
      >
        <button
          className="scotia uppercase font-bold text-sm"
          style={{color: "var(--text-color)"}}
        >
          load more remainings
        </button>
      </div>
  );
};

export default Button;
