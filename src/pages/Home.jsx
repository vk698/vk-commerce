import React from "react";
import { FaHome } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex-cols">
      <div className="flex mt-5 justify-between px-2">
        <div className="flex flex-cols w-[24%] h-14 bg-gray-300  border-l-gray rounded-[15px] items-center justify-center ">
          <div>
            <img
              className="w-[15%] h-[20%]"
              src="../assets/icons/shopping.png"
              alt="error"
            />
          </div>
          <p>Kart...</p>
        </div>

        <div className="flex flex-cols w-[24%] h-14 bg-gray-300  border-l-gray rounded-[15px] items-center justify-center ">
          <img
            className="w-[15%] h-[20%]"
            src="./assets/icons/grocery.png"
            alt=""
          />
          <p>Grocery</p>
        </div>

        <div className="flex flex-cols w-[24%] h-14 bg-gray-300  border-l-gray rounded-[15px] items-center justify-center ">
          <img
            className="w-[15%] h-[20%]"
            src="./assets/icons/travel.png"
            alt=""
          />
          <p>Travel</p>
        </div>

        <div className="flex flex-cols w-[24%] h-14 bg-gray-300  border-l-gray rounded-[15px] items-center justify-center ">
          <img
            className="w-[15%] h-[20%]"
            src="./assets/icons/pay.png"
            alt=""
          />
          <p>Pay</p>
        </div>
      </div>

      <div className="mt-5 flex flex-row ">
        <FaHome size={20} />
        <p className="ml-2">
          {" "}
          Home{" "}
          <span className="text-gray-700">
            {" "}
            705 C/2 ward no.3 , Mehrauli New Delhi{" "}
          </span>
        </p>
      </div>
    </div>
  );
}
