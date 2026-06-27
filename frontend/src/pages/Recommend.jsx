// import { useState } from "react";
// import { recommendBooks } from "../services/api";
// import BookCard from "../components/BookCard";

// function Recommend() {

//     const [bookName, setBookName] = useState("");
//     const [books, setBooks] = useState([]);

//     const handleRecommend = async () => {

//         try {

//             const data = await recommendBooks(bookName);

//             setBooks(data);

//         }

//         catch (err) {

//             console.log(err);

//         }

//     };



//     return (

//         <div className="max-w-7xl mx-auto p-10">

//             <h1 className="text-4xl font-bold mb-8">

//                 Book Recommendation

//             </h1>

//             <div className="flex gap-4 mb-10">

//                 <input

//                     type="text"

//                     placeholder="Enter Book Name"

//                     value={bookName}

//                     onChange={(e)=>setBookName(e.target.value)}

//                     className="border p-3 flex-1 rounded"

//                 />

//                 <button

//                     onClick={handleRecommend}

//                     className="bg-blue-700 text-white px-6 rounded"

//                 >

//                     Recommend

//                 </button>

//             </div>

//             <div className="grid grid-cols-4 gap-8">

//                 {

//                     books.map((book,index)=>(

//                         <BookCard

//                             key={index}

//                             book={book}

//                         />

//                     ))

//                 }

//             </div>

//         </div>

//     );

// }

// export default Recommend;



import { useState } from "react";
import { recommendBooks } from "../services/api";
import BookCard from "../components/BookCard";

function Recommend() {
    const [bookName, setBookName] = useState("");
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRecommend = async () => {
        if (!bookName.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const data = await recommendBooks(bookName);
            setBooks(data);
        } catch (err) {
            console.log(err);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-10">
            <h1 className="text-4xl font-bold mb-8">
                Book Recommendation
            </h1>

            <div className="flex gap-4 mb-10">
                <input
                    type="text"
                    placeholder="Enter Book Name"
                    value={bookName}
                    onChange={(e) => setBookName(e.target.value)}
                    className="border p-3 flex-1 rounded"
                />
                <button
                    onClick={handleRecommend}
                    disabled={loading}
                    className="bg-blue-700 text-white px-6 rounded disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Recommend"}
                </button>
            </div>

            {error && <p className="text-red-600 mb-6">{error}</p>}

            {!loading && books.length === 0 && !error && (
                <p className="text-gray-500">No recommendations yet — try searching for a book.</p>
            )}

            <div className="grid grid-cols-4 gap-8">
                {books.map((book) => (
                    <BookCard
                        key={book.id ?? book.title}
                        book={book}
                    />
                ))}
            </div>
        </div>
    );
}

export default Recommend;