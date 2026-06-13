import img from "../assets/images/client.png"
import img2 from "../assets/images/circles.png"

const Claint = () => {
    return (
     <div className="flex lg:flex sm:flex sm:flex-1  gap-10  m-5  md:p-20 max-h-250 md:h-140 
        
         rounded-2xl bg-gradient-to-l from-[#F00000] to-[#FF8938]">
            <div className=" md:flex gap-10">
                <div className="p-5">
                    <h1 className="text-4xl my-5 text-white">Meet Our Super <br /> Clients</h1>
                    <p className="max-w-3/5 lg:leading-8 text-white">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
                    <button className="btn border-0 bg-white text-[#F00000] my-10 p-5">Show All</button>
                </div>
                <div >



                 <div className=" relative px-8  lg:top-0 lg:-left-40 z-50 md:-left-10  sm:-left-50 ">
                    <img src={img} className="relative top-10 -left-10 border-3 rounded-4xl" alt="" />

                    <div className="  bg-white p-10 rounded-2xl md:w-80">
                         <p className="text-[#777777] ">We are providing the best and suitable home insurance services for the people who are interested to treatment</p>
                        <h3 className="text-black font-bold my-2">Ilham Yuda</h3>
                        <div className="flex justify-between">
                          <h4 className=" text-[#777777]">Businessman</h4>
                          <img src={img2} alt="" />
                        </div>
                    </div>
                </div> 
                 <div className=" relative px-8 -top-65 lg:-top-105 lg:-left-20  opacity-30 md:left-0 md:-top-40">
                    <img src={img} className="relative top-10 -left-10 border-3 rounded-4xl" alt="" />

                    <div className="  bg-white p-10 rounded-2xl  ">
                         <p className="text-[#777777] ">We are providing the best and suitable home insurance services for the people who are interested to treatment</p>
                        <h3 className="text-black font-bold my-2">Ilham Yuda</h3>
                        <div className="flex justify-between">
                          <h4 className=" text-[#777777]">Businessman</h4>
                          <img src={img2} alt="" />
                        </div>
                    </div>
                </div> 
                 <div className=" relative px-8 -top-125 lg:-top-115 lg:-left-20  opacity-30 md:-top-180  ">
                    <img src={img} className="relative top-10 -left-10 border-3 rounded-4xl" alt="" />

                    <div className="  bg-white p-10 rounded-2xl">
                         <p className="text-[#777777] ">We are providing the best and suitable home insurance services for the people who are interested to treatment</p>
                        <h3 className="text-black font-bold my-2">Ilham Yuda</h3>
                        <div className="flex justify-between">
                          <h4 className=" text-[#777777]">Businessman</h4>
                          <img src={img2} alt="" />
                        </div>
                    </div>
                </div> 
{/*                 
                <div className="bg-white p-10 rounded-2xl relative -top-80 -left-20 opacity-50">
                    <img src={img} className="relative -top-15 -left-15 border-3 rounded-4xl" alt="" />

                     <p className="text-[#777777] ">We are providing the best and suitable home insurance services for the people who are interested to treatment</p>
                    <h3 className="text-black font-bold my-2">Ilham Yuda</h3>
                    <div className="flex justify-between">
                          <h4 className=" text-[#777777]">Businessman</h4>
                          <img src={img2} alt="" />
                    </div>
                </div>
                <div className="bg-white p-10 rounded-2xl relative -top-100 -left-20 opacity-50">
                    <img src={img} className="relative -top-15 -left-15 border-3 rounded-4xl" alt="" />

                     <p className="text-[#777777] ">We are providing the best and suitable home insurance services for the people who are interested to treatment</p>
                    <h3 className="text-black font-bold my-2">Ilham Yuda</h3>
                    <div className="flex justify-between">
                          <h4 className=" text-[#777777]">Businessman</h4>
                          <img src={img2} alt="" />
                    </div>
                </div>
                */}

                </div>


               
            </div>
            
        </div>
    );
};

export default Claint;