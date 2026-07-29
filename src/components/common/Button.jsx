import { Link } from "react-router-dom";


function Button({
  children,
  to,
  onClick,
  variant = "primary",
}) {


  const styles = {

    primary:
      "bg-orange-500 text-black hover:bg-orange-600 hover:shadow-orange-500/40",

    secondary:
      "border border-orange-500 text-white hover:bg-orange-500 hover:text-black",

    whatsapp:
      "bg-green-500 text-black hover:bg-green-600",

  };


  const className = `
    inline-flex
    items-center
    justify-center
    rounded-xl
    px-8
    py-4
    font-bold
    transition
    duration-300
    hover:scale-105
    hover:shadow-xl
    ${styles[variant]}
  `;


  if (to) {

    return (

      <Link
        to={to}
        className={className}
      >

        {children}

      </Link>

    );

  }


  return (

    <button
      onClick={onClick}
      className={className}
    >

      {children}

    </button>

  );

}


export default Button;