import type { Book } from "../types";

export type BookStatus = "AVAILABLE" | "OUT_OF_STOCK";





type BookCardProps = {
  book: Book;
  onAddToCart?: (book: Book) => void;
};

export default function BookCard({ book, onAddToCart }: BookCardProps) {
  const isAvailable = book.status === "AVAILABLE";

  return (
    <div className="max-w-sm rounded-2xl shadow-md overflow-hidden bg-white hover:shadow-xl transition duration-300 flex flex-col">
      
      {/* Image */}
      <div className="relative">
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-full h-52 object-cover"
        />

        {/* Stock badge */}
        <span
          className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full ${
            isAvailable
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {isAvailable ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow space-y-2">
        
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {book.title}
        </h2>

        {/* Author */}
        <p className="text-sm text-gray-500">
          by {book.author}
        </p>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {book.description}
        </p>

        {/* Price */}
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-green-600">
            ₹{book.price.toFixed(0)}
          </span>

          <span className="text-xs text-gray-400">
            {book.stockQuantity} left
          </span>
        </div>

        {/* Button */}
        <button
          disabled={!isAvailable}
          onClick={() => onAddToCart?.(book)}
          className={`mt-3 w-full py-2 rounded-lg text-sm font-medium transition ${
            isAvailable
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isAvailable ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </div>
  );
}