import { name } from "@/utils/const";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="flex flex-col items-center justify-center text-xs gap-2">
            <Link href="/privacy-policy" className="hover:underline hover:text-blue-500 transition-colors">Privacy Policy</Link>
            &copy; {new Date().getFullYear()} {name} All rights reserved.
        </footer>
    )
}

export default Footer