import { Activity, Mail, DollarSign } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <div className="flex flex-col items-center justify-center lg:w-full lg:h-full">
            <h1 className="text-4xl font-bold text-primary-text pt-6 lg:pt-32 lg:pb-16">Contact Me</h1>
            <div className="flex flex-col lg:flex-row lg:justify-center lg:w-full lg:h-full">
                <div className="flex flex-col items-center justify-center border bg-card-background border-borders rounded-lg p-4 lg:w-1/3 m-8 h-1/3">
                    <h1 className="text-4xl font-bold text-secondary-text m-4">Email Me</h1>
                    <Mail className="w-10 h-10 text-secondary-text m-4" />
                    <Link href="mailto:luke.shehadeh@gmail.com" className="text-secondary-accent m-4 hover:underline" target="_blank">luke.shehadeh@gmail.com</Link>
                </div>
                <div className="flex flex-col items-center justify-center border bg-card-background border-borders rounded-lg p-4 lg:w-1/3 m-8 h-1/3">
                    <h1 className="text-4xl font-bold text-secondary-text m-4">Hire Me on Upwork</h1>
                    <Activity className="w-10 h-10 text-secondary-text m-4" />
                    <Link href="https://www.upwork.com/freelancers/~0158bc7ec99ebdb6a1?mp_source=share" className="m-4 text-secondary-accent hover:underline" target="_blank">Upwork Profile Link</Link>
                </div>
                <div className="flex flex-col items-center justify-center border bg-card-background border-borders rounded-lg p-4 lg:w-1/3 m-8 h-1/3">
                    <h1 className="text-4xl font-bold text-secondary-text m-4">Hire Me on Fiverr</h1>
                    <DollarSign className="w-10 h-10 text-secondary-text m-4" />
                    <Link href="https://www.fiverr.com/s/zWZW76d" className="m-4 text-secondary-accent hover:underline" target="_blank">Fiverr Profile Link</Link>
                </div>
            </div>
        </div>  
    );
}