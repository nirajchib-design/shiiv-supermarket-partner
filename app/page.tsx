import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Opportunity from "./components/Opportunity";
import Capabilities from "./components/Capabilities";
import Quality from "./components/Quality";
import Categories from "./components/Categories";
import Process from "./components/Process";
import Reasons from "./components/Reasons";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Opportunity />
      <Capabilities />
      <Quality />
      <Categories />
      <Process />
      <Reasons />
      <CTA />
      <Footer />
    </>
  );
}
