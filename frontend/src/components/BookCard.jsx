function BookCard({book}){

    return(

        <div className="bg-white rounded-xl shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 duration-300 p-4">

            <img

                src={book.image}

                alt={book.title}

                className="w-full h-72 object-cover rounded"

            />

            <h2 className="font-bold mt-4">

                {book.title}

            </h2>

            <p className="text-gray-500">

                {book.author}

            </p>

            <div className="flex justify-between mt-3">

                <span>

                    ⭐ {book.rating}

                </span>

                <span>

                    {book.votes} Votes

                </span>

            </div>

        </div>

    );

}

export default BookCard;


