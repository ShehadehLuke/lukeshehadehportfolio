import { ExternalLink } from "lucide-react";

export default function ProjectSlideContents(props: { title: string, description: string, link: string }) {
    return (
        <div className="embla__slide bg-card-background-secondary min-w-full m-6 p-6 flex flex-col items-start justify-center text-left rounded-lg">
            <a href={props.link} target="_blank" rel="noopener noreferrer" className="">
                <h3 className="text-xl font-bold text-primary-text sm:text-2xl">{props.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-text">{props.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">View project<ExternalLink className="w-4 h-4" /> </span>

            </a>
        </div>
    );
}