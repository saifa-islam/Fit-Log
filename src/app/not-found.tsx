import Link from "next/link";

const NotFound = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">

            <h1 className="text-8xl font-bold text-[#C4FF00]">
                404
            </h1>

            <h2 className="text-2xl font-bold text-white mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-400 mt-3">
                Sorry, the page you are looking for does not exist.
            </p>

            <Link
                href="/"
                className="btn bg-[#C4FF00] text-black border-none mt-6"
            >
                Back to Home
            </Link>

        </div>
    );
};

export default NotFound;