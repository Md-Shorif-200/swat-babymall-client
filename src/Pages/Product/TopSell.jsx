import React from 'react';
import iphone from '../../assets/Link → prod21.png.png'
const TopSell = () => {
    return (
       
     <main>
 <section>
         <div className=' w-[1330px] rounded-2xl bg-white p-5'>
            <h3 className=' font-bold text-xl'>top cell phones & tablets</h3>
            <div className='  flex gap-4'>
                    <div className="bg-[url('/slider3.png.png')] w-[864px] h-[310px]  rounded-xl content-center bg-center">
          <h4 className=" w-[248px] font-bold text-3xl text-white  pt-8 ml-14">
            Noise Canceling
            <span className=" font-light text-3xl text-white">Headphones</span>
          </h4>
          <p className=" flex flex-col ml-16 pt-3 text-white">
            <small>Boso Over-Ear Headphone</small>
            <small>Wifi, Voice Assistant,</small>
            <small>Low latency game mde</small>
          </p>
          <button className=" btn bg-white rounded-2xl ml-20 mt-5 font-bold">
            Buy Now
          </button>
        </div>
                <div className="bg-[url('/banner1.png.png')] w-[428px] h-[310px]  rounded-xl  p-5 bg-center">
          <div className=' flex flex-row-reverse'>
            <button className=" btn bg-black text-white rounded-2xl ml-20 mt-1 font-bold">
            Shop Now
          </button>
          <h4 className=" w-[248px] font-bold text-3xl    ml-14">
          redmi note 12

            <span className=" font-light text-3xl ">Pro+ 5g</span>
          </h4>
          </div>
          <p className=" flex flex-col ml-16 pt-3 ">
            <small>Boso Over-Ear Headphone</small>
            <small>Wifi, Voice Assistant,</small>
            <small>Low latency game mde</small>
          </p>
          
        
        </div>
            </div>
        </div>
        </section>
        <section>
            <div className=' w-[1330px] rounded-2xl bg-white p-5'>
                <h3 className=' font-bold text-xl'>
                    Popular Categories
                </h3>
                <div className=' grid grid-cols-5 gap-9  py-8 px-4'>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                    <div className=' flex justify-between'>
                        <p className=' font-bold text-xl'>Iphone (ios)<br/> <span className=' font-normal text-gray-400'>48 items</span></p>
                        <img src={iphone}/>
                    </div>
                </div>
            </div>
        </section>
     </main>
       
    );
};

export default TopSell;