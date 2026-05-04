import React from "react";
import { BiCode, BiRocket, BiUser } from "react-icons/bi";
import { BsLightbulb } from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
const highlights = [
  {
    icon: BiCode,
    title: "Clean code",
    description:
      "Writing maintainable, scalable code that stands the test of time."
  },

  {
    icon: BiRocket,
    title: "performance",
    description:
      "Optimizing for speed and deliverying lightning-fast user experiences."
  },

  {
    icon: FaUsers,
    title: "Collaboration",
    description: "Working closely with teams  to bring ideas to life."
  },

  {
    icon: BsLightbulb,
    title: "Innovation",
    description: "Staying ahead with the latest technology and best practices."
  },
];
const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left */}
          <div className="space-y-8">
            <div className="animate-fade-in ">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future
              <span className="font-serif italic font-normal text-white">
                {" "}
                One componet at a time.
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p className="text-white/50 text-sm md:text-base leading-relaxed text-justify">
                A highly motivated team in Computer Science, specializing in
                creating robust and user-centric digital experiences. our
                background in full-stack development — React, Node.js, MongoDB —
                combined with a great passion for UI/UX design, fuels my drive
                to build intuitive and high-performance web interfaces.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Our mission is to create digital experiences that are not just
                functional, but truly delightful-products that user love to use
                and developer love to maintain"
              </p>
            </div>
          </div>

          {/* right */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl animate-fade-in animation-delay-400">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 ">{item.title}</h3>
                <p className="text-sm text-muted-foreground ">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
