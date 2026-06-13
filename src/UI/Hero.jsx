import img from "../assets/images/banner.png"
const Hero = () => {
    return (
        <div className="m-5 text-black bg-white"> 
            <div className="text-center md:flex justify-between md:px-20 ">
                <div className="m-5">
                    <h1 className="text-4xl py-10 font-bold ">It's good  <br />
                        tea time at The <br /> Tea House</h1>
                    <p className="max-w-96">Tea and Botanical Solutions Supplier Give Optimum Satisfaction To Your Taste Buds.</p>
                    <button className=" bg-gradient-to-r
                                    from-orange-300
                                    to-red-500 py-4 px-8 my-10 rounded-2xl">Explore More </button>    
                </div>
                <div>
                    <img className="p-5 md:w-96 md:m-10 relative" src={img} alt="" />
                    <div className="bg-amber-50 p-3 rounded-2xl w-40  relative bottom-20 left-20 md:bottom-30 md:right-75">
                        <h3> 5.00</h3>
                        <p>Trust Pilot Ratings</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;