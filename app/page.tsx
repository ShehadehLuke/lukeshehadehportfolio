import NavBar from "@/app/components/nav";
import ProjectCarousel from "@/app/components/projectCarousel";

export default function Home() {

  return (
      <div className="flex flex-col items-center justify-center ml-8">
        <section id="overview">
          <h1 className="text-4xl font-bold mt-8 text-accent">Hi. I'm Luke.</h1>
          <p className="text-md font-semibold mb-6 text-secondary-accent">Maker • Developer • Designer.</p>
          <div className="bg-card-background border-1 border-borders w-3xl mt-4 mb-16 shadow-md inset-shadow-sm/50 rounded-md p-6 text-left">
            <h1 className="text-lg font-semibold">About Me.</h1>
            <p className="text-secondary-text">
              I'm an information systems student at Towson University with a concentration in interface 
              design. I'm a passionate creator with a love for many parts of software development,
              including information systems management, user interface design, game development,
              and product management. When I'm not programming I'm pursuing one of my many other hobbies,
              including 3D modeling, writing, and drone photography.
            </p>
          </div>
        </section>
      <section id="projects">
        <div className="">
        <ProjectCarousel />
        </div>
      </section>
    </div>
  );
}
