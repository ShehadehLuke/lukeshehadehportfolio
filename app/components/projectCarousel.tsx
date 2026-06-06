"use client";
import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import ProjectSlideContents from "./projectSlideContents";

const projects = [
    {
        title: "Triplet",
        description: "Triplet is a open source trip planning website built with Next.js, Tailwind CSS, and TypeScript. It uses HeroUI for several UI components, Supabase for the database, Clerk for authentication, and Vercel for deployment.",
        link: "https://triplet-liart.vercel.app/"
    },
    {
        title: "DocStart",
        description: "DocStart is a documentation summary system built with Python, and the OpenAI API. It uses the OpenAI API to summarize documentation files. It can also crawl documentation websites and summarize the contents.",
        link: "https://github.com/ShehadehLuke/DocStart"
    },
    {
        title: "WhenIsItAiring",
        description: "WhenIsItAiring is a website that allows you to search the date that an anime is airing its next episode. It's built with Next.js and the AniList API.",
        link: "https://whenisitairing.vercel.app/"
    }
]

export default function ProjectCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
      });

    const goToPrev = () => emblaApi?.scrollPrev();
    const goToNext = () => emblaApi?.scrollNext();

    return (
        <div className="w-full max-w-3xl border-borders border-1 rounded-lg shadow-md bg-card-background p-6 inset-shadow-sm/50">
            <h1 className="text-2xl font-bold text-primary-text">Projects</h1>
            <div className="embla flex flex-col">
                <div className="embla__viewport overflow-hidden" ref={emblaRef}>
                    <div className="embla__container flex touch-pan-y touch-pinch-zoom">
                        {projects.map((project) => (
                            <ProjectSlideContents key={project.title} title={project.title} description={project.description} link={project.link} /> 
                        ))}
                    </div>
                </div>  
                <div className="flex flex-row justify-between w-full mt-4">
                    <button className="rounded-md border border-borders bg-card-background-secondary px-4 py-2 text-sm font-medium text-primary-text transition-colors hover:border-accent hover:text-accent" onClick={goToPrev}>Previous</button>
                    <button className="rounded-md border border-borders bg-card-background-secondary px-4 py-2 text-sm font-medium text-primary-text transition-colors hover:border-accent hover:text-accent" onClick={goToNext}>Next</button>
                </div>
            </div>
        </div>
    )
}