import React from 'react';
import tab from  '../../linkLogo/prod10.png.png'
import headphone from  '../../linkLogo/Link.png'
import casee from  '../../linkLogo/prod11.png.png'
import watch from  '../../linkLogo/prod12.png.png'
import { FaCheckCircle } from 'react-icons/fa';
const Category = () => {
    return (
<div className=' flex bg-white'> 
    <div className="w-[302px] h-[597px] p-10  rounded-xl  bg-[#EEEFF6]">
      {/* Title with button */}
          <h2 className="text-lg font-bold mb-4">Categories</h2>
      <div className="flex justify-between items-center ">
    
      
      </div>
        <button className="btn   bg-white"> All Category</button>

      {/* Second Title */}
      <h3 className="text-xl font-bold my-3 ">
        Cell Phones & Tablets
      </h3>

      {/* Category List */}
      <ul className=" pl-5 space-y-2 text-md font-medium">
        <li>Smartphones</li>
        <li>Android Phones</li>
        <li>iPhones</li>
        <li>Tablets</li>
        <li>Smartwatches</li>
        <li>Accessories</li>
        <li>Gaming Smartphone</li>
        <li>Chargers & Cables</li>
        <li>Headphones</li>
        <li>Cell Phones </li>
        <li>Smartphone Accessories </li>
        <li>Window Tablets </li>
      </ul>
    </div>
    <div className=' w-[967px] h-[602px]  pt-10 px-5 '>
        <h2 className=' font-bold text-xl py-2'>BEST SELLER IN THIS CATEGORY</h2>
        <div className=' flex w-full justify-between'>
                   <div className=" bg-base-100 w-[224px] shadow-sm">
     <figure className="px-2 pt-10 flex flex-col">
       <img
         src={headphone}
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
   {/* card2 */}
            <div className=" bg-base-100 w-[224px] shadow-sm">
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
   {/* card3 */}
            <div className=" bg-base-100 w-[224px] relative shadow-sm">
     <figure className="px-2 pt-10 flex flex-col relative">
       <span className=' text-white rounded-xl p-1 text-xl absolute z-20 top-2 left-2 font-semibold w-16  bg-green-500'>save $1234</span>
   
       <img
         src={casee}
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
               {/* <button className="btn btn-soft btn-secondary">FREE GIFT</button> */}
             </div>
             <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
       <div className="card-actions">
       </div>
     </div>
   </div>
   {/* card4 */}
            <div className=" bg-base-100 w-[224px] relative shadow-sm">
     <figure className="px-2 pt-10 flex flex-col relative">
       <span className=' text-white absolute z-20 top-2 left-2 rounded-xl p-1 text-xl font-semibold w-16  bg-green-500'>save $1234</span>
   
       <img
         src={watch}
         alt="Shoes"
         className="rounded-xl" />
         <span className=' w-fit mx-auto text-gray-300 '>(123)</span>
     </figure>
     <div className="grid p-1 ">
       <h2 className="card-title items-start justify-start">BOSO 2 Wireless <br></br>On Ear
   Headphone</h2>
               <h2 className=' font-semibold text-xl '>$3534</h2>
                         <div className="flex my-2 items-center gap-1">
               <button className="btn w-24  p-1 text-white  bg-gray-300">SHIPPING $3.00</button>
               {/* <button className="btn w-24 px-0 btn-soft btn-success">FREE SHIPPING</button>
               <button className="btn btn-soft btn-secondary">FREE GIFT</button> */}
             </div>
             <p className=' w-full flex items-center gap-2'><span><FaCheckCircle className=' text-green-500'/></span> instock</p>
       <div className="card-actions">
       </div>
     </div>
   </div>
   
   </div>
    </div>
</div>
    );
};

export default Category;