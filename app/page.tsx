import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Activities from "@/components/Activities";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
export default function Page() {
  return (<Motion><Navbar /><main className="mx-auto max-w-5xl px-5"><Hero /><About /><Education /><Experience /><Skills /><Activities /><Projects /><Contact /></main><Footer /></Motion>);
}
