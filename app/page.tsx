import { About } from "@/components/About";
import { Contributions } from "@/components/Contributions";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { VideoBlock } from "@/components/VideoBlock";
import { Work } from "@/components/Work";

// The reference keeps its content in a centered 1440px column, and only the
// video block spans the full browser width.
const column = "mx-auto w-full max-w-[1440px]";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <div className={column}>
          <Hero />
        </div>
        <VideoBlock />
        <div className={column}>
          <Work />
          <About />
          <Contributions />
        </div>
      </main>
      <div className={column}>
        <Footer />
      </div>
    </>
  );
}
