
import img from "../assets/images/bg_cup.png"
import img4 from "../assets/images/arrow.png"

import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
const Footer = () => {
    return (
        <div className="    gap-10  m-5 md:p-20 
         rounded-2xl   ">
            <div>
                <div className=" justify-between md:flex md:justify-between">
                    <img className="w-20 h-20  "  src={img} alt="" />
                    
                    <h5>Ready to get strated?  <button className="btn ml-10 bg-gradient-to-r
                                    from-orange-300
                                    to-red-500 p-5 my-10">Explore More </button>    
                    </h5>
                </div>

            </div>
            <div className="lg:flex lg:justify-between  ">
                <div>
                    <ul className="">
                        <li className="text-2xl my-4">Quick Links</li>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Insurance</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div>
                    <ul className="">
                        <li className="text-2xl my-4">Our Service</li>
                        <li>Life Insurance</li>
                        <li>Car Insurance</li>
                        <li>Health Insurance</li>
                        <li>House Insurance</li>
                    </ul>
                </div>
                <div>
                    <ul className="">
                        <li className="text-2xl my-4">Help</li>
                        <li>FAQs</li>
                        <li>Contact Us</li>
                       
                    </ul>
                </div>
                <div>
                    <h2>Subscribe to our <br /> newsletter</h2>
                    <form className="border-b-2 pb-2">
                        <input type="email" name="email" placeholder="Email Address" id="" />
                        {/* <input type="submit" value="Submit" /> */}
                        <button className="bg-gradient-to-r
                                    from-orange-300
                                    to-red-500 w-10 h-10 rounded-4xl"><img className="p-3" src={img4} alt="" /></button>
                    </form>
                    <div className="flex  my-5">
                        <FaFacebook className="m-3" />
                        <FaInstagram className="m-3" />
                        <FaLinkedin className="m-3" />
                       
                        
                    </div>
                </div>
            </div>
            <small className="m-auto">© 2027 UIDesign.to - All rights reserved.</small>
        </div>
    );
};

export default Footer;