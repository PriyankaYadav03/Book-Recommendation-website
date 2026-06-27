import { Link } from "react-router-dom";

function Navbar(){

    return(

        <nav className="bg-blue-700 text-white flex justify-between items-center px-10 py-4 shadow-lg">

            <h1 className="text-3xl font-bold">

                📚 BookVerse

            </h1>

            <div className="space-x-8">

                <Link

                    to="/"

                    className="hover:text-yellow-300"

                >

                    🏠 Home

                </Link>

                <Link

                    to="/recommend"

                    className="hover:text-yellow-300"

                >

                    ✨ Recommend

                </Link>

            </div>

        </nav>

    );

}

export default Navbar;
