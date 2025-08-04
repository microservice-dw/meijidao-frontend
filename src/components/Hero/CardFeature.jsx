import React from "react";
import "./Cardfeatures.css";
import frame from "../../assets/images/frame.png";
import Path1 from "../../assets/svgs/button.svg";
import Group3 from "../../assets/images/group3.png";
import kidsimg from "../../assets/images/kidsimg.png";
import battery from "../../assets/images/battery.PNG";
import Frame from "../../assets/default/Frame-4.png";
import { useNavigate } from "react-router-dom";
const CardFeature = ({
  id,
  picture,
  phase,
  name,
  rate,
  desc,
  raised,
  maximum,
  access,
  participants,
  progress,
  bit,
  profilePage,
}) => {
  const navigate = useNavigate();
  return (
    <div data-aos="fade-up" className="cardFeatures">
      <div
        className="cardfeature one relative mt-5 py-2 px-1 pb-8 bg-no-repeat"
        style={{
          backgroundImage: `url(${frame})`,
          backgroundSize: "100% 100%",
        }}
      >
        <div
          style={{
            // backgroundColor: "var(--bg-color)",
            height: "100%",
            width: "100%",
          }}
        >
          <div className="firstcard">
            <div className="cardimage">
              <div
                className="cardimg rounded"
                style={{
                  background: `url(${picture})`,
                  backgroundSize: "100% 100%",
                  height: "40%",
                  width: "70%",
                  border: "3px solid gold",
                }}
              ></div>
              <div
                className="bg-no-repeat  relative  p-2 card-image-phase"
                style={{
                  background: `url(${Group3})`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "20%",
                  width: "70%",
                  backgroundSize: "100% 100%",
                }}
              >
                <p
                  className="scotia uppercase leading-3 text-sm"
                  style={{ fontSize: "0.6em", color: "var(--text-color)" }}
                >
                  {phase}
                </p>
              </div>
            </div>
            <div className="cardtext">
              <div className="upper">
                <h1
                  className="quest uppercase text-xl  "
                  style={{ color: "var(--text-color)" }}
                >
                  {name}
                </h1>
                <div
                  className="bg-no-repeat relative card-rate"
                  style={{
                    backgroundImage: `url(${Path1})`,
                  }}
                >
                  <p
                    className="scotia uppercase text-white text-sm"
                    style={{
                      fontSize: "0.7rem",
                      display: "flex",
                      margin: "0.2rem 0.2rem",
                      color: "var(--text-color)",
                    }}
                  >
                    {rate}
                  </p>
                </div>
              </div>

              <div className="lower">
                <p
                  className="orionis text-white w-11/12 opacity-70"
                  style={{ color: "var(--text-color)" }}
                >
                  {desc}
                </p>
              </div>
            </div>
          </div>
          <div className="secondcard bg-no-repeat">
            <div className="cyptia__card-body-details">
              <div className="cyptia__card-body-details-total">
                <h2 className="scotia" style={{ color: "(--text-color)" }}>
                  TOTAL RAISED
                </h2>
                <h1 className="quest text-2xl">{raised}</h1>
              </div>
              <div className="cyptia__card-body-details-max">
                <h2 className="scotia" style={{ color: "(--text-color)" }}>
                  MAXIMUM
                </h2>
                <h1 className="quest">{maximum}</h1>
              </div>
              <div className="cyptia__card-body-details-access">
                <h2 className="scotia" style={{ color: "(--text-color)" }}>
                  ACCESS
                </h2>
                <h1 className="quest">{access}</h1>
              </div>
            </div>
            <div className="cyptia__card-body-progress">
              <div className="cyptia__card-body-progress-text1">
                <h2
                  className="orionis opacity-70"
                  style={{ color: "(--text-color)" }}
                >
                  Progress
                </h2>
                <h3 className="orionis" style={{ color: "(--text-color)" }}>
                  Num Participants {participants}
                </h3>
              </div>
              <div className="battery-wrapper">
                <div className="cyptia__card-body-progress-bar">
                  <div
                    className="battery"
                    style={{
                      // marginRight: 100 - progress + "%",
                      width: progress + "%",
                    }}
                  ></div>
                </div>
              </div>
              <div className="cyptia__card-body-progress-text1">
                <h2 className="orionis" style={{ color: "(--text-color)" }}>
                  {progress}%
                </h2>
                <h3 className="orionis" style={{ color: "(--text-color)" }}>
                  {bit}
                </h3>
              </div>
            </div>
            {/* {profilePage && (
              <div className="card-feature-relative">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/apply");
                  }}
                  className="card-feature-apply-btn"
                >
                  Apply
                </button>
              </div>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFeature;
