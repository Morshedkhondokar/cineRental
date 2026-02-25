import Logo from "./assets/logo.svg";
import Ring from "./assets/ring.svg";
import Moon from "./assets/icons/moon.svg";
import Sun from "./assets/icons/sun.svg";
import ShoppingCart from "./assets/shopping-cart.svg";
import { useContext, useState } from "react";
import CartDetails from "./cine/CartDetails";
import { MovieContext, ThemeContext } from "./context";

export default function Header() {
  const [showCart, setShowCart] = useState(false);
  const { state } = useContext(MovieContext);
  const { darkMoode, setDarkMode } = useContext(ThemeContext);

  // console.log(state.cartData);

  const handleCartShow = () => {
    setShowCart(true);
  };

  return (
    <header>
      {showCart && <CartDetails onClose={() => setShowCart(false)} />}

      <nav className="container flex items-center justify-between space-x-10 py-6">
        <a href="index.html">
          <img
            src={Logo}
            width="139"
            height="26"
            alt="Logo"
          />
        </a>

        <ul className="flex items-center space-x-5">
          <li>
            <a
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block"
              href="#"
            >
              <img
                src={Ring}
                width="24"
                height="24"
                alt="Ring"
              />
            </a>
          </li>
          <li>
            <button
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block cursor-pointer"
             onClick={() => setDarkMode(!darkMoode)}
            >
              <img
                src={darkMoode ? Sun : Moon}
                width="24"
                height="24"
                alt=""
              />
            </button>
          </li>
          <li>
            <button
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block"
              onClick={handleCartShow}
            >
              <img
                src={ShoppingCart}
                width="24"
                height="24"
                alt="Cart"
              />
              {state.cartData.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-[#12cf6f]
                 text-white text-xs rounded-full w-5 h-5 flex items-center 
                 justify-center"
                >
                  {state.cartData.length}
                </span>
              )}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
