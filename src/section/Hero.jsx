import React from "react";
import Button from "../component/Button";
import { TbArrowRight } from "react-icons/tb";
import DownloadCVButton from "../component/DownloadCVButton";
import { GrGithub, GrInstagram } from "react-icons/gr";
import { FcDown } from "react-icons/fc";
import { BsTiktok } from "react-icons/bs";
import { CgMoveDown } from "react-icons/cg";
import { FaDownload } from "react-icons/fa";

const skills = [
  "React",
  "Node.js",
  "JavaScript",
  "MongoDB",
  "Vercel",
  "TailwindCSS",
  "MUI",
  "Git",
  "Express",
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/herobg.jpeg"
          alt="Hero Image"
          className="w-full h-full object-cover opacity-40 "
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80  to-background" />
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-event-none ">
        {[...Array(30)].map((_, i) => (
          <div
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20b2a6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* left */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rouned-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse " />
                Web Developer
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Crafting <span className="text-primary glow-text">digital</span>
                <br />
                experience with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm LILIUMS<span className="text-primary">OPS</span> - a web
                developer specializing in React, Node.js, and Javascript.I build
                scalable, performant web applications that user love.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg">
                Contact Us
                <TbArrowRight className="w-5 h-5 mt-1 " />
              </Button>
              <DownloadCVButton>
                <FaDownload className="w-5 h-5" />
                Download CV
              </DownloadCVButton>
            </div>

            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: GrGithub, href: "#" },
                { icon: BsTiktok, href: "#" },
                { icon: GrInstagram, href: "#" },
              ].map((social, idx) => (
                <a
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* right */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-img1.jpeg"
                  alt="LiliumsOPS"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />
                {/*  */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm">Available for work</span>
                  </div>
                </div>
                {/*  */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animate-delay-500">
                  <div className="text-2xl font-bold text-primary">1+</div>
                  <div className="text-xs text-foreground">Years Exp.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*  */}
        <div className="mt-20 animate-fade-in animation-delay-600 ">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden ">
            <div className="flex animate-marquee ">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors  ">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in  animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary  "
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <CgMoveDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
