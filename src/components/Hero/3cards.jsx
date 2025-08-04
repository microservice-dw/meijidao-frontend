import { fromJSON } from "postcss";
import React from "react";
import frame from "../../assets/svgs/Tcard.svg";
import Bitmap from "../../assets/images/Bitmap.png";
import Group from "../../assets/images/Group1.png";
import "./cardstyle.css";

const Cards = () => {
  return (
    <div className="cards bg-no-repeat">
      <div
        className="card one relative mt-5 p-7 bg-no-repeat"
        style={{
          backgroundImage: `url(${frame})`,
          backgroundSize: "100% 100%",
        }}
      >
        <div className="card-inner" >
        <h2 className="uppercase font-bold text " style={{color:  "var(--text-color)"}}>
          <span style={{ color:  "var(--text-color2)" }}>what is</span> launchpad?
        </h2>
        <div
          className="cardimg"
          style={{
            background: `url(${Bitmap})`,
            backgroundSize: "100% 100%",
            height: "0.5rem",
            width: "8rem",
  
          }}
        ></div>
        <p
          className=" text-white  text-s"
          style={{ fontSize: "0.7rem", textAlign: "justify",  fontFamily: "Orionis",color:  "var(--text-color)" }}
        >
          tia mollitia repudiandae error necessitamollitia repudiandae error
          necessita error necessitatibus, laboriosam, exercitationem vitae
          repellat ab sapiente. Eius doloremque consequatur alias laudantium
          eos.Lorem ipsum dolor sit amet, consectetur adipisicing elit.
        </p>

        <div
          className="bg-no-repeat "
          style={{
            display: "flex",
            justifyContent: "center",
            background: `url(${Group})`,
            marginBottom: "-1rem",
            backgroundSize: "100% 100%",
            height: "2rem",
            width: "10rem",
          }}
        >
          <button
            className="uppercase font-bold  "
            style={{
              fontSize: "0.7rem",
              height: "70%",
              marginTop: "2%",
              width:"70%",
              cursor: "pointer",
              color: "var(--text-color)" ,
              zIndex: 4

            }}
          >
            learn more
          </button>
        </div>
      </div>
      </div>
      <div
        className="card one relative mt-5 p-7 bg-no-repeat"
        style={{
          backgroundImage: `url(${frame})`,
          backgroundSize: "100% 100%",
        }}
      >
         <div className="card-inner" >
        <h2 className="uppercase text-white  font-bold text " style={{color:  "var(--text-color)"}}>
          <span style={{   color: "var(--text-color2)" }}>tier </span> system
        </h2>
        <div
          className="cardimg"
          style={{
            background: `url(${Bitmap})`,
            backgroundSize: "100% 100%",
            height: "0.5rem",
            width: "8rem",
          }}
        ></div>
        <p
          className="  text-s "
          style={{ fontSize: "0.7rem", textAlign: "justify" , fontFamily: "Orionis", color: "var(--text-color)" }}
        >
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic, reprehenderit, earum numquam tempore cupiditate molestiae itaque iure, voluptatum error velit beatae pariatur sequi. Soluta expedita autem facilis dolore ipsa veritatis!
        </p>

        <div
          className="bg-no-repeat "
          style={{
            display: "flex",
            justifyContent: "center",
            background: `url(${Group})`,
            marginBottom: "-1rem",
            backgroundSize: "100% 100%",
            height: "2rem",
            width: "10rem",
          }}
        >
          <button
            className="uppercase text-white font-bold"
            style={{
              fontSize: "0.6rem",
              height: "70%",
              marginTop: "2%",
              width:"70%",
              cursor: "pointer",
              color: "var(--text-color)" 
            }}
          >
            learn more
          </button>
        </div>
      </div>
      </div>
      <div
        className="card one relative mt-5 p-7 bg-no-repeat"
        style={{
          backgroundImage: `url(${frame})`,
          backgroundSize: "100% 100%",
          }}
      >
         <div className="card-inner" >
        <h2 className="uppercase font-bold text " style={{color:  "var(--text-color)"}}>
          <span style={{   color: "var(--text-color2)" }}>how to get</span> started?
          <div
          className="cardimg"
          style={{
            background: `url(${Bitmap})`,
            backgroundSize: "100% 100%",
            height: "0.5rem",
            width: "8rem",
            marginTop: "2rem"
          }}
        ></div>
        </h2>  
        <p
          className=" text-white  text-s "
          style={{ fontSize: "0.7rem", textAlign: "justify", fontFamily: "Orionis" , color: "var(--text-color)" }}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci perspiciatis, quibusdam a quidem delectus numquam voluptatum illum quia voluptate voluptas ipsam blanditiis libero, obcaecati eius dolore eaque dolores perferendis necessitatibus?
        </p>

        <div
          className="bg-no-repeat "
          style={{
            display: "flex",
            justifyContent: "center",
            background: `url(${Group})`,

            marginBottom: "-1rem",

            backgroundSize: "100% 100%",
            height: "2rem",
            width: "10rem",
          }}
        >
          <button
            className="uppercase font-bold"
            style={{
              fontSize: "0.6rem",
              height: "70%",
              marginTop: "2%",
              width:"70%",
              color: "var(--text-color)" ,
              cursor: "pointer"
            }}
          >
            learn more
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
