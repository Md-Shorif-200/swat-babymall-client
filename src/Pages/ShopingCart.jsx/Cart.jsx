import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { IoMdAdd, IoMdRemove } from "react-icons/io";

// image
import img_1 from "../../../public/MyProductCart/prod26.png.png";
import img_2 from "../../../public/MyProductCart/prod27.png.png";
import img_3 from "../../../public/MyProductCart/prod65.png.png";

const cartData = [
  {
    productName: "SROK Smart Phone 128GB, Oled Retina",
    oldPrice: null,
    currentPrice: "$579.00",
    saveAmount: "$189.00",
    isNew: false,
    shipping: "FREE SHIPPING",
    availability: "in stock",
    rating: null,
    additionalInfo: null,
    image: img_1,
  },
  {
    productName:
      "aPod Pro Tablet 2023 LTE + Wifi, GPS Cellular 12.9 Inch, 512GB",
    oldPrice: null,
    currentPrice: "$979.00",
    saveAmount: null,
    isNew: true,
    shipping: "$2.95 SHIPPING",
    availability: "in stock",
    rating: null,
    additionalInfo: null,
    image: img_2,
  },
  {
    productName: "Samsung Galaxy X6 Ultra LTE 4G/128 Gb, Black Smartphone",
    oldPrice: null,
    currentPrice: "$659.00",
    saveAmount: null,
    isNew: true,
    shipping: "FREE SHIPPING",
    availability: "in stock",
    rating: null,
    additionalInfo: "FREE GIFT",
    image: img_3,
  },
];

const Cart = () => {
  return (
    <div className="cart common_padding py-5">
      <div className="section_heading mb-4">
        <p className="heading_text text-gray-600">
          home / page / <span className="font-semibold text-black">cart</span>
        </p>
      </div>

      {/* cart details  */}
      <div className="cartDetails">
        <div className="may_carts  flex flex-col gap-4 ">
          {cartData.map((cart, index) => (
            <div
              key={index}
              className=" w-[80%] flex items-center  rounded-lg shadow-sm p-4 justify-between"
            >
              {/* Product Image & Badge */}
              <div className="flex items-start gap-4 w-2/5">
                <div className="relative">
                  <div className="img w-[220px] h-[250px] bg-white shadow-sm flex justify-center items-center ">
                    <img
                      src={cart.image}
                      alt={cart.productName}
                      className="w-[80%]  object-cover rounded-md"
                    />
                  </div>
                  {cart.saveAmount && (
                    <span className="absolute top-1 left-1 bg-green-500 text-white text-xs px-2 py-1 rounded">
                      SAVE {cart.saveAmount}
                    </span>
                  )}
                </div>
                <div className="flex flex-col">
                  <p className="text-gray-400 text-sm">(152)</p>
                  <h2 className="font-semibold text-sm text-gray-900 leading-snug">
                    {cart.productName}
                  </h2>
                  <p className="text-red-500 font-semibold text-lg mt-1">
                    {cart.currentPrice}
                  </p>

                  {/* Quantity Selector */}
                  <div className="flex items-center mt-2 border border-gray-300 rounded-md w-fit bg-white">
                    <button className="px-2 py-1 text-gray-500 hover:bg-gray-100">
                      <IoMdRemove />
                    </button>
                    <span className="px-4 py-1 text-gray-800 font-medium">
                      1
                    </span>
                    <button className="px-2 py-1 text-gray-500 hover:bg-gray-100">
                      <IoMdAdd />
                    </button>
                  </div>

                  {/* Shipping Info */}
                  <p className="text-green-600 text-xs font-semibold mt-2">
                    {cart.shipping}
                  </p>
                  <div className="flex items-center gap-1 text-sm mt-1">
                    <FaCheckCircle className="text-green-600" />
                    <span className="text-gray-700 capitalize">
                      {cart.availability}
                    </span>
                  </div>
                </div>
              </div>

              {/* Color Options */}
              <div className="flex gap-2">
                <span className="w-5 h-5 rounded-full bg-gray-300 inline-block"></span>
                <span className="w-5 h-5 rounded-full bg-pink-300 inline-block"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cart;
