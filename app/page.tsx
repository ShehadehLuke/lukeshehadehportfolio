"use client";

import Link from "next/link";
import { CodeIcon, ComputerIcon } from "lucide-react";
import Image from "next/image";

const services = [
  {
    title: "Next.js Development",
    description: `I offer website development using Next.js, Tailwind CSS, Typescript, and a headless CMS of your choice. 
    This is a good solution if you need a complicated or completely custom website. I also offer website maintenance 
    and support for already built websites. This is perfect for businesses, entrepeneurs, and creatives who want a more
    complex website.`,
    icon: <CodeIcon />,
  },
  {
    title: "Wordpress Development",
    description: `I offer website development using Wordpress. I offer maintenance for these types of websites as well. This is the ideal choice for people who 
    want a portfolio, writer's website, or a simple blog that they believe will need to change frequently.`,
    icon: <ComputerIcon />,
  },
]

export default function Home() {

  return (
      <div className="flex flex-col items-center justify-center m-12">
        <div className="flex flex-col lg:flex-row lg:items-end items-center justify-center gap-12">
          <Image src="/Luke.JPG" alt="Profile" width={300} height={300} className="rounded-lg border-3 border-borders" />
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold font-hand text-primary-text w-full text-center">Luke Reed Shehadeh</h1>
            <p className="text-md font-semibold mb-6 text-primary-text">Founder, Developer, Creator</p>
            <div className="bg-card-background border-borders rounded-lg p-6 w-full lg:w-3xl text-center gap-2">
              <h1 className="text-2xl font-semibold text-secondary-text">About Me</h1>
              <p className="text-secondary-text text-lg text-center tracking-wider">
                I&apos;m a software engineer, drone pilot, founder, and writer. I have a passion for creation, 
                creativity, innovation, and problem solving. I&apos;m the founder, former editor-in-chief, and website developer of&nbsp;
                <Link href="https://thefanatic.org" target="_blank" className="text-secondary-accent hover:underline">The Fanatic Literary 
                Magazine</Link>, a literary magazine that publishes genre fiction and genre art. I also have
                created many other projects, all available to see on the <Link href="/projects" className="text-secondary-accent hover:underline">Projects</Link> page. I&apos;m currently a student at Towson University, where I&apos;m pursuing
                a Bachelor of Science in Information Systems with a concentration in interface design.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-3xl font-semibold font-hand mt-8">Services</h2>
          <p className="text-primary-text text-lg text-center tracking-wider">I offer two services. Find the one you need below!</p>
          <div className="flex flex-col lg:flex-row gap-2 justify-evenly mt-6">
            {services.map((service) => (
              <div key={service.title} className="flex flex-col items-center justify-evenly bg-card-background border-borders text-secondary-text rounded-lg p-6 w-full lg:w-1/3">
                <div className="flex flex-row items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="text-secondary-text text-lg text-center tracking-wider">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
  );
}
