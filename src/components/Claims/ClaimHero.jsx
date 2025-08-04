import React from "react";
import "./claimhero.css";
import SelectNetwork from "./SelectNetwork";

export const ClaimHero = () => {
  return (
    <>
      <div
        data-aos="fade-up"
        className="sm:w-10/12 w-11/12 mx-auto flex pb-0 sm:pb-8 justify-between items-start details-top-container "
      >
        <div className="flex-w-half sm-flex-w-full">
          <h1
            className="scotia text-2xl mb-5 md:text-4xl sm:text-3xl"
            style={{ color: "var(--text-color)" }}
          >
            Claim Your Meiji Tokens
          </h1>
          <p
            className="orionis text-sm md:text-base mb-8"
            style={{ color: "var(--text-color)" }}
          >
            maecenas laoreet, mi nec condimentum auctor, ex leo imperdiet risus,
            id sodales eros diam nec odio. Ut libero velit, convallis nec
            lacinia vel, euismod a tellus. Etiam non euismod ante. Maecenas at
            hendrerit ipsum. Sed aliquam sem dapibus endrerit ipsum. Sed aliquam
            sem dapibus endrerit ipsum. Sed aliquam sem dapibus mi efficitudrent
            ipsum. Sed aliquam sem dapibus mi efficitudrent ipsum. Sed aliquam
            sem dapibus mi efficitur, ac mollis turpis lacinia.
          </p>
          <SelectNetwork />
        </div>
      </div>
    </>
  );
};
