import BookCard from "./components/BookCard";
import Title from "./components/Title";

export default function AppContainer() {
  return (
 <div className='bg-slate-800 text-slate-200 p-8 min-h-screen min-w-screen'>
<Title />
<BookCard
  book={{
    id: "6ffe306c-acd0-404d-b99e-886b4d6d5048",
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "A handbook of agile software craftsmanship",
    price: 499.99,
    stockQuantity: 50,
    status: "AVAILABLE",
    coverImageUrl: "https://example.com/images/clean-code.jpg",
  }}
/>


    </div>
  )
}