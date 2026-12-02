import { getPublicationYear } from "../../utils/year.js";

function BookItem({ book, onSelectBook }) {
  const year = getPublicationYear(book.releaseDate) ?? "Ano não informado";

  return (
    <li className="book-list-item">
      <button
        className="book-item-button"
        type="button"
        onClick={() => onSelectBook(book)}
      >
        <span className="book-item-title">{book.title || "Título não informado"}</span>
        <span className="book-item-year">{year}</span>
        <span className="book-item-arrow" aria-hidden="true">›</span>
      </button>
    </li>
  );
}

export default BookItem;
