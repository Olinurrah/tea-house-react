

const Navbar = () => {
  
    return (
      

        <>
        <div className="navbar  shadow-sm  bg-gradient-to-r
                                    from-orange-300
                                    to-red-500 py-4 px-8 my-10 rounded-2xl">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3  p-2 shadow">
        <li><a>Home</a></li>
        <li><a>Products</a></li>
        <li><a>News</a></li>
        <li><a>About us</a></li>
        <li><a>Order</a></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Tea House</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
       <li><a>Home</a></li>
        <li><a>Products</a></li>
        <li><a>News</a></li>
        <li><a>About us</a></li>
        <li><a>Order</a></li>
    </ul>
  </div>
  <div className="navbar-end">
   <button className="btn rounded-2xl hover:-gray-100  border-0   bg-gradient-to-r
                                    from-orange-300
                                    to-red-500">Order Now</button>
  </div>
</div>
        </>
    );
};

export default Navbar;