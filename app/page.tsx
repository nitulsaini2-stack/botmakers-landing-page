
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Competitions from "@/components/Competitions";
import Journey from "@/components/Journey";
import Botleague from "@/components/Botleague";
import Categories from "@/components/Categories";
import Sports from "@/components/Sports";
import Register from "@/components/Register";
import Join from "@/components/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main >
      <Navbar />
      <Hero /> 
      <Competitions /> 
      <Journey />
      <Botleague />
      <Categories />
      <Sports />
      <Register />
      <Join />
      <Footer />

       {/* Placeholder for other sections like Programs, Community, Ranks */}
      {/* <div className="flex items-center justify-center h-[50vh]">
        <p className="text-zinc-600 tracking-widest uppercase text-sm font-mono">
          Arena Background Loading...
        </p>
      </div> */}
    </main>
  );
}