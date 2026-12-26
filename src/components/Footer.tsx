import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#0E0F11] border-t border-[#25262A]">

            <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        width={24}
                        height={24}
                        alt="FitLog Logo"
                    />

                    <span className="font-heading text-white font-bold">
                        FITLOG
                    </span>
                </Link>

                <p className="text-[#9CA3AF] text-xs text-center">
                    © 2026 FitLog — Workout Library. Train hard, log honest.
                </p>

            </div>

        </footer>
    );
};

export default Footer;