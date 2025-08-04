import React, { useState } from "react";
import { Heading } from "../header/Heading";
import CardFeature from "../../components/Hero/CardFeature";
import kidsimg from "../../assets/images/kidsimg.png";
import Button from "../../components/Hero/Button";
import frameheading from "../../assets/images/frameheading.png";
import line from "../../assets/images/line.png";
import { AiOutlineDown } from "react-icons/ai";
const CompletedPools = ({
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
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
    },
    {
      picture: kidsimg,
      phase: "2nd phase",
      name: "rare nft",
      rate: "18usd*6.25 smch",
      desc: "L elit. Libero natus ipsa repellendque delectus adipisci enim iusto molestias velit asperiores, mollitia veniam vitae? Beatae illo perspiciatis ex temporibus praesentium esse architecto sequi doloribus saepe placeat vitae doloremque optio voluptatibus eum, perferendis libero! Laboriosam.",
      raised: "71445675.56 BUSD",
      maximum: "1912.90 BUSD",
      access: "public",
      participants: 400,
      progress: 100,
      bit: "400778.7440078361 BIT",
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
                  <CardFeature
                    id={i}
                    picture={cardData.picture}
                    phase={cardData.phase}
                    name={cardData.name}
                    rate={cardData.rate}
                    desc={cardData.desc}
                    raised={cardData.raised}
                    maximum={cardData.maximum}
                    access={cardData.access}
                    participants={cardData.participants}
                    progress={cardData.progress}
                    bit={cardData.bit}
                  />
                </a>
              ))}
            </div>
            {!profilePage && <Button />}
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default CompletedPools;
