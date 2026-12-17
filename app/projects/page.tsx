import Image from "next/image";
import Link from "next/link";


const projects: {name: string, image?: string, description: string, link: string}[] = [
    {
        name: "The Fanatic Literary Magazine",
        image: "/TheFanatic.png",
        link: "https://thefanatic.org",
        description: "As the founder and website developer for The Fanatic Literary Magazine, I was responsible for developing the website, reading submissions, and leading a team of volunteers to publish the genre fiction online."
    },
    {
        name: "Grub Street Website Management",
        image: "/GrubStreet.png",
        link: "https://wp.towson.edu/grubstreetlitmag/",
        description: "As a website manager for Grub Street, I was responsible for managing the website, updating the content, and ensuring the website was running smoothly."
    },
    
]
export default function Projects() {
    return (
        <div className="flex flex-col items-center justify-center m-12">
            <h1 className="text-4xl font-bold text-primary-text">Projects</h1>
            <div className="flex flex-col lg:flex-row flex-wrap w-full gap-12 h-full mt-12">
                {projects.map((project) => (
                    <div key={project.name} className="flex flex-col bg-card-background rounded-lg items-center justify-evenly w-full lg:w-1/3">
                        <Link href={project.link} className="hover:underline text-2xl font-bold text-secondary-accent mx-6 my-2 lg:mt-4 text-center">{project.name}</Link>
                        <p className="text-secondary-text mx-6 my-2 lg:m-6">{project.description}</p>
                        {project.image && <Image src={project.image} alt={project.name} width={400} height={400} className="mb-4"/>}
                    </div>
                ))}
            </div>
        </div>
        );
    }