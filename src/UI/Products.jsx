import img1 from "../assets/images/tea-1.png"
import img2 from "../assets/images/tea-2.png"
import img3 from "../assets/images/tea-3.png"
import img4 from "../assets/images/tea-4.png"
const Products = () => {
    return (
        <div className="m-5 text-black bg-white p-2 md:p-5">
            <div className="text-center ">
                <h1 className="pb-5 text-4xl sm:text-2xl font-bold">Our Featured Products</h1>
                <p className=" lg:px-20">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
            </div>
            <div className=" grid grid-cols-1 lg:grid lg:grid-cols-4 md:grid md:grid-cols-2 gap-5 mx-10 sm:mx-0 my-20">
                <div className="container min-w-50 mr- p-5 rounded-2xl
                bg-gradient-to-b
                from-pink-100
                to-purple-50">
                    <img src={img1} alt="product" className="p-5 m-auto " />
                    <h2 className="text-center text-2xl">Milk Tea</h2>
                    <p className="text-center"> Creamer could be replaced by fresh milk</p>
                </div>
                <div className="container min-w-50 p-5 rounded-2xl
                bg-gradient-to-b
                from-pink-100
                to-purple-50">
                    <img src={img2} alt="product" className="p-5 m-auto " />
                    <h2 className="text-center text-2xl">Black Tea</h2>
                    <p className="text-center"> Creamer could be replaced by fresh milk</p>
                </div>
                <div className="container min-w-50 p-5 rounded-2xl
                bg-gradient-to-b
                from-pink-100
                to-purple-50">
                    <img src={img3} alt="product" className="p-5 m-auto " />
                    <h2 className="text-center text-2xl">Lemon Tea</h2>
                    <p className="text-center"> Creamer could be replaced by fresh milk</p>
                </div>
                <div className="container min-w-50 p-5 rounded-2xl
                bg-gradient-to-b
                from-pink-100
                to-purple-50">
                    <img src={img4} alt="product" className="p-5 m-auto " />
                    <h2 className="text-center text-2xl">Green Tea</h2>
                    <p className="text-center"> Creamer could be replaced by fresh milk</p>
                </div>
              
            </div>
            
        </div>
    );
};

export default Products;