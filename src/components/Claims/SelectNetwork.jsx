import React from "react";
import network1 from "../../assets/icons/Network_1.png";
import network2 from "../../assets/icons/Network2.png";
import network3 from "../../assets/icons/Network_3.png";
import network4 from "../../assets/icons/Network_4.png";
import network5 from "../../assets/icons/Network_5.png";
import network6 from "../../assets/icons/Network_6.png";
import network7 from "../../assets/icons/Network_7.png";
import buttonBg from "../../assets/default/Frame_1.png";
import innerFrame from "../../assets/default/InnerFrame_1.png";
import "./selectNetwork.css";

const networks = [
  { link: network1 },
  { link: network2 },
  { link: network3 },
  { link: network4 },
  { link: network5 },
  { link: network6 },
  { link: network7 },
];

const SelectNetwork = () => {
  return (
    <>
      <div>
        <h1
          className="scotia smHeadingText mt-10 mb-2"
          style={{ color: "var(--text-color)" }}
        >
          Select Network
        </h1>
        <div className="networks mb-10 flex">
          <ul className="form-social-links text-3xl">
            {networks.map((network, index) => (
              <li
                className="inline-block w-14 h-14 selectNetworkItems text-white bg-no-repeat p-3 mr-2 mb-2"
                style={{
                  backgroundImage: `url(${innerFrame})`,
                  backgroundSize: "100% 100%",
                }}
              >
                <img src={network.link} className="w-max align-middle" />
                {/* <div
                  className="p-2 h-auto flex justify-center"
                  style={{
                    background: `url(${innerFrame})`,
                    backgroundSize: 'cover',

                  }}>
                </div> */}
              </li>
              // <div
              //   className="bg-no-repeat network w-16  mt-10 text-center mx-auto w-fit p-1"
              //   style={{
              //     background: `url(${buttonBg})`,
              //     backgroundSize: "100% 100%",
              //   }}
              //   key={index}
              // >

              // </div>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default SelectNetwork;
