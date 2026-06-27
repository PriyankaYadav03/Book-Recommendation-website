function SearchBar(){

    return(

        <div className="flex justify-center mb-12">

            <input

                type="text"

                placeholder="Search books..."

                className="border rounded-l-lg p-3 w-96"

            />

            <button

                className="bg-blue-700 text-white px-6 rounded-r-lg"

            >

                Search

            </button>

        </div>

    );

}

export default SearchBar;