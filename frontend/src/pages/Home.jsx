import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import { getPopularBooks } from "../services/api";

function Home() {

  const [books, setBooks] = useState([]);

  useEffect(() => {

    async function loadBooks() {

      try {

        const data = await getPopularBooks();

        setBooks(data);

      } catch (err) {

        console.log(err);

      }

    }

    loadBooks();

  }, []);

  return (

    <>

      <Hero />

      <SearchBar />

      <div className="max-w-7xl mx-auto px-10">

        <h2 className="text-3xl font-bold mb-8">

          Popular Books

        </h2>

        <div className="grid grid-cols-4 gap-8">

          {

            books.map((book,index)=>(

              <BookCard

                key={index}

                book={book}

              />

            ))

          }

        </div>

      </div>

    </>

  );

}

export default Home;