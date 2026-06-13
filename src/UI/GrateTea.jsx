
import img2 from "../assets/images/fresh-1.png"
import img3 from "../assets/images/fresh-2.png"

const GrateTea = () => {
    return (
        <div className="md:flex gap-10  m-5 text-black bg-white  p-5 md:p-20">
            <div id="gridContainer" className="gap-5 grid grid-cols-1 ">
                <div className="A rounded-2xl bg-gradient-to-l from-red-100 to-orange-300"> <img src="" alt="" /></div>
                <div className="B rounded-2xl bg-gradient-to-b from-gray-200 to-gray-900"> <img className="m-auto py-10 " src={img2} alt="" /></div>
                <div className="C rounded-2xl bg-gradient-to-b from-green-100 to-orange-00"> <img className="m-auto py-10 " src={img3} alt="" /></div>
                <div className="D rounded-2xl bg-gradient-to-b from-pink-200 to-orange-100"> <img src="" alt="" /></div>
            </div>
            <div className="my-10">
                <h1 className="text-4xl font-bold my-5">Great Tea, Freshly <br /> Presented</h1>
                <p>The meaning of gong cha is chanese is to provide the best tea to emperor from all possessions . It represents the highest quality and self expectation. Establishing in 2006, Gong cha had been deeply appreciated by its custoers  because of good words of mouth and unique customized service orginated from Taiwan.</p>
                <h3 className="text-2xl my-5">Unique Taste</h3>
                <p>A Unique and different style from other teapots gives a luxurious and minimalist impression</p>
                <h3 className="text-2xl my-5">Premium Quality</h3>
                <p>Premium Quality that makes tea more elegant and more durable when you use it.</p>
            </div>
        </div>
    );
};

export default GrateTea;