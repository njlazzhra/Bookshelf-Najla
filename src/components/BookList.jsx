import React from "react";
import { Link } from "react-router-dom";

export default function BookList({ books, onEdit, onDelete }) {
  if (!books || books.length === 0) {
    return <p className="empty">Belum ada buku. Tambahkan buku baru.</p>;
  }

  return (
    <div className="book-list">
      <table className="responsive-table">
        <thead>
          <tr>
            <th>Judul</th>
            <th>Penulis</th>
            <th>Tanggal</th>
            <th>Penerbit</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              {/* Link ke halaman detail */}
              <td>
                <Link to={`/buku/${book.id}`} className="link-title">
                  {book.judul}
                </Link>
              </td>

              <td>{book.penulis}</td>
              <td>{book.tanggalPublikasi}</td>
              <td>{book.penerbit}</td>

              <td className="action-buttons">
                <button
                  className="btn small"
                  onClick={() => onEdit(book)}
                >
                  Edit
                </button>

                <button
                  className="btn small danger"
                  onClick={() => onDelete(book.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
