import { MovieContext, ThemeContext } from "./context";
import { useReducer, useState } from "react";
import Page from "./Page";
import { cartReducer, initialState } from "./reducers/cartReducer";

 import { ToastContainer } from 'react-toastify';

export default function App() {
  const [darkMoode, setDarkMode] = useState(true);
  const [state, dispatch] = useReducer(cartReducer, initialState)
  return (
    <>
      <ThemeContext.Provider value={{darkMoode, setDarkMode}}>
        <MovieContext.Provider value={{ state, dispatch }}>
          <Page />
          <ToastContainer/>
        </MovieContext.Provider>
      </ThemeContext.Provider>
    </>
  );
}
