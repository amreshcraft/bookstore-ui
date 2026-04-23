import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { fetchBooks,  } from "../api/bookApi";
import type { Book } from "../types";

export default function BookList() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        const loadBooks = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await fetchBooks();

                if (!ignore) {
                    setBooks(Array.isArray(data) ? data : data?.data ?? []);
                }
            } catch (err: any) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        loadBooks();

        return () => {
            ignore = true;
        };
    }, []);



    if (loading) {
        return <p className="text-center">Loading books...</p>;
    }

    if (error) {
        return <p className="text-red-500 text-center">{error}</p>;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            {Array.isArray(books) &&
                books.map((book) => (
                    <BookCard key={book.id ?? Math.random()} book={book} />
                ))}
        </div>
    );
}