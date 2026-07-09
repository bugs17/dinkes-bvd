import { Hero } from "@/components/front/hero";
import { Navbar } from "@/components/front/navbar";
import { QuickLinks } from "@/components/front/quicklinks";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuickLinks />
    </>
  );
}
