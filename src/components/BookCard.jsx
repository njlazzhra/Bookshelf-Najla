import React from "react";
import { Link } from "react-router-dom";

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <article className="card">
      <h3><Link to={`/buku/${book.id}`} className="link-title">{book.judul}</Link></h3>
      <p><strong>Penulis:</strong> {book.penulis}</p>
      <p><strong>Tgl:</strong> {book.tanggalPublikasi}</p>
      <p><strong>Penerbit:</strong> {book.penerbit}</p>
      <div className="card-actions">
        <button className="btn small" onClick={() => onEdit(book)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(book.id)}>Hapus</button>
      </div>
    </article>
  );
}
