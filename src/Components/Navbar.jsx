import { useEffect, useState } from "react";
import { AiOutlineSun } from "react-icons/ai";
import { IoMdCart } from "react-icons/io";
import { MdLanguage } from "react-icons/md";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [isOpacity, setIsOpacity] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // console.log(isOpacity);
      setIsOpacity(window.scrollY > window.innerHeight)
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpacity]);

  return (
    <nav className={`border-none fixed shadow-amber-950/30 lg:px-10 py-4 overflow-hidden inset-x-0 top-0 rounded-b-4xl px-5 ${isOpacity ? "bg-[#c8bcb1] top-0 rounded-b-[50px] inset-x-0" : "bg-white/50 lg:top-4 lg:rounded-[50px] lg:inset-x-8"} shadow-lg`}>
      <div className="flex items-center justify-between">
        <a
          href="#"
          className="font-alex flex gap-3 py-1 ml-2 mr-2 text-3xl antialiased font-semibold"
        >
          <svg
            fill="#000000"
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="0 0 490 490"
            xmlSpace="preserve"
            width="26px"
            height="26px"
            transform="matrix(-1, 0, 0, 1, 0, 0)"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <g>
                {" "}
                <g>
                  {" "}
                  <g>
                    {" "}
                    <path d="M480,220H300V10c0-5.522-4.477-10-10-10H10C4.477,0,0,4.478,0,10v470c0,5.522,4.477,10,10,10h265c5.523,0,10-4.478,10-10 v-30h120v30c0,5.522,4.477,10,10,10h35c5.523,0,10-4.478,10-10v-30h5c5.523,0,10-4.478,10-10V275h5c5.523,0,10-4.478,10-10v-35 C490,224.478,485.523,220,480,220z M140,470H20v-85h120V470z M140,365H20V20h120V365z M230,470h-70V20h120v200h-75 c-5.523,0-10,4.478-10,10v35c0,5.522,4.477,10,10,10h10v165c0,5.522,4.477,10,10,10h5V470z M265,470h-15v-20h15V470z M440,470 h-15v-20h15V470z M455,430H235v-70h220V430z M455,340H235v-65h220V340z M470,255H215v-15h255V255z"></path>{" "}
                    <rect x="330" y="295" width="30" height="20"></rect>{" "}
                    <rect x="330" y="380" width="30" height="20"></rect>{" "}
                    <rect x="180" y="160" width="20" height="40"></rect>{" "}
                    <rect x="100" y="160" width="20" height="40"></rect>{" "}
                    <rect x="65" y="415" width="30" height="20"></rect>{" "}
                  </g>{" "}
                </g>{" "}
              </g>{" "}
            </g>
          </svg>
          Furniture
        </a>
        <div className="lg:block hidden">
          <ul className="mt-4 flex flex-col gap-x-6 gap-y-1.5 lg:mt-0 lg:flex-row lg:items-center">
            <li>
              <Link to="/" className="gap-x-2 font-caveat hover:text-primary flex items-center p-1 font-semibold text-3xl antialiased">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="gap-x-2 font-caveat hover:text-primary flex items-center p-1 font-semibold text-3xl antialiased">
                Products
              </Link>
            </li>
            <li>
              <Link to="" className="gap-x-2 font-caveat hover:text-primary flex items-center p-1 font-semibold text-3xl antialiased">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div className="hidden gap-2 lg:flex">
          <AiOutlineSun className="cursor-pointer" size="24px" />
          <MdLanguage className="cursor-pointer" size="24px" />
          <Link to="/cart">
            <IoMdCart className="cursor-pointer" size="24px">
              <span class="absolute right-[6%] top-[6%] grid min-h-2.5 min-w-2.5 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full border border-slate-800 bg-slate-800 px-1 py-0.5 text-xs leading-none text-slate-50">5</span>
            </IoMdCart>
          </Link>
          {/* <AiFillSun size="24px" /> */}
        </div>

        <div
          data-toggle="collapse"
          data-target="#navbarCollapse"
          aria-expanded="false"
          aria-controls="navbarCollapse"
          className="place-items-center border align-middle select-none font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-sm min-w-[34px] min-h-[34px] rounded-md bg-transparent border-transparent text-slate-800 hover:bg-slate-200/10 hover:border-slate-600/10 shadow-none hover:shadow-none ml-auto grid lg:hidden cursor-pointer"
        >
          <svg
            width="2em"
            height="2em"
            strokeWidth="2"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            color="currentColor"
            className="w-6 h-6"
          >
            <path
              d="M3 5H21"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
            <path
              d="M3 12H21"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
            <path
              d="M3 19H21"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
