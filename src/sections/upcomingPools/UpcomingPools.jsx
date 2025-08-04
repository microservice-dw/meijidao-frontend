import React, { useState } from "react";
import { Heading } from "../header/Heading";
import UCard from "../../components/ucard/UCard";
import kidsimg from "../../assets/images/kidsimg.png";
import frameheading from "../../assets/images/frameheading.png";
import line from "../../assets/images/line.png";
import { AiOutlineDown } from "react-icons/ai";

const UpcomingPools = ({
  heading,
  showDetail = false,
  profilePage = false,
  length = -1,
}) => {
  const [collapse1, setCollapse1] = useState(showDetail);

  const toggle = () => {
    setCollapse1(!collapse1);
  };

  const data = [
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "1912.90 BUSD",
      minimum: "TBA",
      access: "public",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "1912.90 BUSD",
      minimum: "TBA",
      access: "public",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "1912.90 BUSD",
      minimum: "TBA",
      access: "public",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "1912.90 BUSD",
      minimum: "TBA",
      access: "public",
    },
  ];

  if (length == -1 && data) length = data.length;

  return (
    <div>
      <div className="features">
        <Heading heading={heading} toggle={toggle} expand={collapse1} />

        {collapse1 ? (
          <>
            <div className="featureCard">
              {data.slice(0, length).map((cardData, i) => (
                <a href={`/pool?id=${i}`} key={i}>
                  <UCard
                    id={i}
                    picture={cardData.picture}
                    phase={cardData.phase}
                    name={cardData.name}
                    rate={cardData.rate}
                    desc={cardData.desc}
                    raised={cardData.raised}
                    minimum={cardData.minimum}
                    access={cardData.access}
                  />
                </a>
              ))}
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default UpcomingPools;
