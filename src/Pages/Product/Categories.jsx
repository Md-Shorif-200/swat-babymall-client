import React from "react";
import brad1 from "../../assets/brand1.png.png";
import brad2 from "../../assets/brand2.png.png";
import brad3 from "../../assets/brand3.png.png";
import brad4 from "../../assets/brand4.png.png";
import brad5 from "../../assets/brand5.png.png";
import tab from  '../../linkLogo/prod10.png.png'
import { FaCheckCircle } from "react-icons/fa";

const Categories = () => {
  return (
    <div className=" flex justify-between bg-white mt-5">
     <div>
      <div className="w-[302px]  p-10  rounded-xl  bg-[#EEEFF6]">
        <div className=" flex justify-between">
          {" "}
          <h2 className="text-lg font-bold mb-4">Categories</h2>{" "}
          <p> reset all</p>
        </div>
        <div className=" grid grid-cols-2 justify-around">
          <button className=" btn bg-white  px-3 py-1 ">min:453.00</button>
          <button className=" btn bg-white  px-3 py-1 ">min:453.00</button>
          <button className=" btn bg-white  px-3 py-1 ">min:453.00</button>
          <button className=" btn bg-white  px-3 py-1 ">min:453.00</button>
        </div>

        <p className=" font-bold mt-5 text-xl">By Brands</p>
        <input className=" input mt-5"></input>

        <div className="  flex py-4 gap-5">
          <input type="checkbox" defaultChecked className="checkbox" />
          <img src={brad1} />
          <p>(12)</p>
        </div>
        <div className="  flex py-4 gap-5">
          <input type="checkbox" defaultChecked className="checkbox" />
          <img src={brad2} />
          <p>(12)</p>
        </div>
        <div className="  flex py-4 gap-5">
          <input type="checkbox" defaultChecked className="checkbox" />
          <img src={brad3} />
          <p>(12)</p>
        </div>
        <div className="  flex py-4 gap-5">
          <input type="checkbox" defaultChecked className="checkbox" />
          <img src={brad4} />
          <p>(12)</p>
        </div>
        <div className="  flex py-4 gap-5">
          <input type="checkbox" defaultChecked className="checkbox" />
          <img src={brad5} />
          <p>(12)</p>
        </div>
        <p className=" font-bold mt-5 text-xl">By Brands</p>
        <input
          type="range"
          min={0}
          max="100"
          value="30"
          className="range range-xs text-green-500"
        />
        <div className=" flex gap-2 items-center pt-5">
          <button className=" btn px-3 py-2 bg-white ">$ 30</button>
          <p className=" text-2xl">-</p>
          <button className=" btn px-3 py-2 bg-white ">$ 1000</button>
        </div>

        <p className=" font-bold mt-5 text-xl">By Ratings</p>

        <div>
          <div className=" flex justify-between py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32)</p>
          </div>
          <div className=" flex justify-between py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32)</p>
          </div>
          <div className=" flex justify-between py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32)</p>
          </div>
          <div className=" flex justify-between py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32)</p>
          </div>
          <div className=" flex justify-between py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32)</p>
          </div>
        </div>
        <p className=" font-bold mt-5 text-xl">By ScreenSize</p>
        <div className=" grid grid-cols-2">
          <button className=" btn px-3 py-2 bg-white ">7” & Under</button>
          <button className=" btn px-3 py-2 bg-white ">7.1” - 8.9”</button>
          <button className=" btn px-3 py-2 bg-white ">9” - 10.9”</button>
          <button className=" btn px-3 py-2 bg-white ">11” & Greater</button>
        </div>
        <p className=" font-bold mt-5 text-xl">By Color</p>
        <div className=" grid grid-cols-5 gap-4 pt-5">
          <button className=" w-10 h-10 rounded-2xl bg-blue-500"></button>
          <button className=" w-10 h-10 rounded-2xl bg-amber-600"></button>
          <button className=" w-10 h-10 rounded-2xl bg-pink-700"></button>
          <button className=" w-10 h-10 rounded-2xl bg-purple-700"></button>
          <button className=" w-10 h-10 rounded-2xl bg-white"></button>
          <button className=" w-10 h-10 rounded-2xl bg-green-500"></button>
          <button className=" w-10 h-10 rounded-2xl bg-cyan-500"></button>
        </div>
        <p className=" font-bold mt-5 text-xl">By Memories</p>
        <div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(128gb)</p>
          </div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(64gb)</p>
          </div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(256gb)</p>
          </div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(512gb)</p>
          </div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(32gb)</p>
          </div>
          <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className=" text-xl">(16gb)</p>
          </div>

        </div>
                <p className=" font-bold mt-5 text-xl">By Condition</p>
  <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className="font-bold text-md">(New)<span>32</span></p>
          </div>
  <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className="font-bold text-md">(New)<span>21</span></p>
          </div>
  <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className="font-bold text-md">(New)<span>15</span></p>
          </div>
  <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className="font-bold text-md">(New)<span>35</span></p>
          </div>
  <div className=" flex gap-3 py-3">
            <input type="checkbox" defaultChecked className="checkbox" />
            <p className="font-bold text-md">(New)<span>26</span></p>
          </div>
      </div>
         <div className="w-[302px] not-only-of-type:pt-4 pl-4  bg-[url('/slider7.png.png')] grid grid-cols-2  justify-end  font-bold text-sm  bg-cover rounded-xl   bg-center   h-[215px]">
          <div className=" grid justify-between   p-4">
           <div>
             <p className=" font-bold h-fit text-white text-2xl">OKOD</p>
            <p className=" font-light text-white text-xl">
              hero 11+ black
            </p>
           </div>
           <div>
            <p className=" text-sm text-gray-300">from</p>
            <p className=" text-2xl text-green-500 font-bold">$634</p>
           </div>
          </div>
        </div>
        </div>


          <div className=" grid  bg-white justify-between grid-cols-4 ">

            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
            <div className=" bg-base-100 w-[224px] h-fit shadow-sm">
             <figure className="px-2 pt-10 flex flex-col">
               <img
                 src={tab}
                 alt="Shoes"
                 className="rounded-xl" />
                 <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
             </figure>
             <div className="grid p-1 ">
               <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
           Headphone</h2>
                       <h2 className=' font-semibold text-xl '>$3534</h2>
                                 <div className="flex my-2 items-center gap-1">
                       <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
                       <button className="btn btn-soft btn-secondary">FREE GIFT</button>
                     </div>
                     <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
               <div className="card-actions">
               </div>
             </div>
           </div>
           
          </div>
    </div>
  );
};

export default Categories;
