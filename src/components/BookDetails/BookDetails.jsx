import { useState } from "react";
import { getPublicationYear } from "../../utils/year.js";

// A capa controla o próprio erro de carregamento com estado React,
// sem mexer diretamente no DOM.
function BookCover({ src, title }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="cover-fallback">
        <span aria-hidden="true">✧</span>
        <small>Capa indisponível</small>
      </div>
    );
  }

  return (
    <img
      className="book-cover"
      src={src}
      alt={`Capa do livro ${title || ""}`}
      onError={() => setFailed(true)}
    />
  );
}

function BookDetails({ book }) {
  if (!book) {
    return (
      <div className="details-placeholder">
        <span className="placeholder-icon" aria-hidden="true">✧</span>
        <p>Selecione um livro para visualizar os detalhes.</p>
      </div>
    );
  }

  const year = getPublicationYear(book.releaseDate) ?? "Não informado";

  return (
    <article className="book-details-card">
      <div className="cover-wrapper">
        {/* key: ao trocar de livro o estado "failed" da capa é reiniciado */}
        <BookCover
          key={book.cover ?? book.title}
          src={book.cover}
          title={book.title}
        />
      </div>

      <div className="book-information">
        <span className="detail-label">LIVRO SELECIONADO</span>
        <h3>{book.title || "Título não informado"}</h3>
        <p className="publication-year">Publicado em {year}</p>

        <div className="detail-divider" />

        <div className="detail-block">
          <h4>Descrição</h4>
          <p>{book.description || "Descrição não disponível."}</p>
        </div>

        <div className="pages-info">
          <span className="pages-icon" aria-hidden="true">▤</span>
          <span>
            <strong>{book.pages ?? "Não informado"}</strong>
            <small> páginas</small>
          </span>
        </div>
      </div>
    </article>
  );
}

export default BookDetails;
