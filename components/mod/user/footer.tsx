import { name } from "@/utils/const";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-center gap-2 text-xs">
      &copy; {new Date().getFullYear()} {name} All rights reserved.
      <Link
        href="/privacy-policy"
        className="transition-colors hover:text-blue-500 hover:underline"
      >
        Privacy Policy
      </Link>
    </footer>
  );
};

export default Footer;
