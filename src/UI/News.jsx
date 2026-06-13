import img from "../assets/images/news-1.png"
import img2 from "../assets/images/news-2.png"
import img3 from "../assets/images/news-3.png"




const News = () => {
    return (
     <div className="lg: gap-10  m-5 text-black bg-white p-5 md:p-20">

        <div className="text-center">
            <h1 className="text-4xl font-bold m-3">News & Events</h1>
            <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
        </div>
        <div className="grid lg:grid lg:grid-cols-3  md:grid-cols-2 gap-5 my-10">
            <div className="border p-3 w-">
                <img className="w-full" src={img} alt="" />
                <p>Feb 05, 2027</p>
                <h3 className="text-2xl my-2">Collecting 8 points for discount</h3>
                <p className="max-w-70">There are many variations of passages of Lorem Ipsum available.</p>
                <button className="btn my-4">Learn More</button>
            </div>
            <div className="border p-3">
                <img className="w-full" src={img2} alt="" />
                <p>Feb 05, 2027</p>
                <h3 className="text-2xl my-2">Collecting 8 points for discount</h3>
                <p className="max-w-70">There are many variations of passages of Lorem Ipsum available.</p>
                <button className="btn my-4">Learn More</button>
            </div>
            <div className="border p-3">
                <img className="w-full" src={img3} alt="" />
                <p>Feb 05, 2027</p>
                <h3 className="text-2xl my-2">Collecting 8 points for discount</h3>
                <p className="max-w-70">There are many variations of passages of Lorem Ipsum available.</p>
                <button className="btn my-4">Learn More</button>
            </div>
        </div>
     </div>
    );
};

export default News;