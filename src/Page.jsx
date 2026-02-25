import Header from "./Header";
import Sidebar from "./Sidebar";
import MovieList from "./cine/MovieList";
import Footer from "./Footer";
import { useContext } from "react";
import { ThemeContext } from "./context";

export default function Page() {
    const {darkMoode} = useContext(ThemeContext)

  return (
    <div  className={`h-full w-full ${darkMoode ? "dark":""} dark:bg-[#171923] dark:text-white`}>
      <Header />
      <main>
        <div className="container grid lg:grid-cols-[218px_1fr] gap-14">
          <Sidebar />
          <MovieList />
        </div>
      </main>
      <Footer />
    </div>
  );
}
