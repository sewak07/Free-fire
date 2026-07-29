import { Link, NavLink } from "react-router-dom";
import { FaFire, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";


function Navbar() {

  const [open, setOpen] = useState(false);


  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Tournament",
      path: "/tournament",
    },
    {
      name: "Rules",
      path: "/rules",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];


  return (

    <header
      className="
      fixed
      top-0
      z-50
      w-full
      border-b
      border-zinc-800
      bg-black/80
      backdrop-blur-xl
      "
    >

      <nav
        className="
        mx-auto
        flex
        max-w-7xl
        items-center
        justify-between
        px-6
        py-5
        "
      >


        {/* Logo */}

        <Link
          to="/"
          className="
          flex
          items-center
          gap-3
          text-2xl
          font-black
          "
        >

          <div
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-lg
            bg-orange-500
            text-black
            "
          >
            <FaFire />
          </div>


          <span>
            FF
            <span className="text-orange-500">
              ARENA
            </span>
          </span>


        </Link>



        {/* Desktop Menu */}

        <div className="hidden items-center gap-8 md:flex">


          {links.map((link)=>(

            <NavLink

              key={link.name}

              to={link.path}

              className={({isActive})=>

                `
                font-semibold
                transition

                ${
                  isActive
                  ?
                  "text-orange-500"
                  :
                  "text-zinc-300 hover:text-orange-500"
                }

                `
              }

            >

              {link.name}

            </NavLink>

          ))}



          <Link

            to="/tournament"

            className="
            rounded-xl
            bg-orange-500
            px-6
            py-3
            font-bold
            text-black
            transition
            hover:scale-105
            hover:bg-orange-600
            "

          >

            Register

          </Link>


        </div>



        {/* Mobile Button */}

        <button

          onClick={()=>setOpen(!open)}

          className="
          text-2xl
          text-orange-500
          md:hidden
          "

        >

          {
            open
            ?
            <FaTimes />
            :
            <FaBars />
          }


        </button>


      </nav>



      {/* Mobile Menu */}

      {
        open && (

          <div
            className="
            border-t
            border-zinc-800
            bg-black
            px-6
            py-6
            md:hidden
            "
          >

            <div className="flex flex-col gap-5">


              {
                links.map((link)=>(

                  <NavLink

                    key={link.name}

                    onClick={()=>setOpen(false)}

                    to={link.path}

                    className="
                    text-lg
                    font-semibold
                    text-zinc-300
                    hover:text-orange-500
                    "

                  >

                    {link.name}

                  </NavLink>


                ))
              }


              <Link

                to="/tournament"

                className="
                rounded-xl
                bg-orange-500
                px-6
                py-3
                text-center
                font-bold
                text-black
                "

              >

                Register Team

              </Link>


            </div>

          </div>

        )

      }


    </header>

  );

}


export default Navbar;