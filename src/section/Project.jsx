import React from "react";
import { BsArrowUpRight } from "react-icons/bs";
import DownloadCVButton from "../component/DownloadCVButton";

const Projects = [
  {
    title: "Rahila Coffee",
    description:
      "A fullStack coffee store with realtime product and user monitoring",
    image: "/RahilaCoffee.png",
    tags: ["React", "Tailwindcss", "Javascript", "MUI", " Node.js"],
    link: "rahila-coffee-frontend-pdqg17m2r-rahilacoffee-hashs-projects.vercel.app",
  },

  {
    title: "Pixel Lab",
    description: "Portfolio",
    image: "/pixelLab.png",
    tags: ["React", "Tailwindcss"],
    link: "rahila-coffee-frontend-pdqg17m2r-rahilacoffee-hashs-projects.vercel.app",
  },
];

const Project = () => {
  return (
    <section id="project" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16 ">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate fade-in  ">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Explore our journey through projects and technical expertise. Each
            section represents a milestone in my continuous learning path.
          </p>
        </div>
        {/* project */}
        <div className="grid md:grid-cols-2 gap-8">
          {Projects.map((item, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 animatiom-delay-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover transition-tranform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={item.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <BsArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <BsArrowUpRight
                    className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 
                  group-hover:translate-y-1 transition-all "
                  />
                </div>
                <p className="text-muted-foreground  text-sm">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagidx) => (
                    <span
                      key={tagidx}
                      className="px-4 py-1.5 rounded-full bg-surface tex-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <DownloadCVButton >
          View All project 
          <BsArrowUpRight className="w-4 h-4"/>
        </DownloadCVButton>
        </div>
        
      </div>
    </section>
  );
};

export default Project;
