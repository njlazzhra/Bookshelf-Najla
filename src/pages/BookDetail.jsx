import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function BookDetail({ books = [], onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Pastikan ID cocok: id bisa number/string → samakan dulu ke string
  const book = books.find(b => String(b.id) === String(id));

  if (!book) {
    return (
      <main className="container detail">
        <h2>Buku Tidak Ditemukan</h2>
        <p>Data buku dengan ID tersebut tidak tersedia.</p>
        <Link className="btn" to="/">Kembali ke Daftar Buku</Link>
      </main>
    );
  }

  function handleDelete() {
    const confirmDelete = window.confirm(`Yakin ingin menghapus buku "${book.judul}"?`);
    if (!confirmDelete) return;

    onDelete(book.id);
    navigate("/");
  }

  return (
    <main className="container detail">
      <button className="btn" onClick={() => navigate(-1)}>← Kembali</button>

      <h2 className="detail-title">{book.judul}</h2>

      <ul className="detail-list">
        <li><strong>Penulis:</strong> {book.penulis}</li>
        <li><strong>Tanggal Publikasi:</strong> {book.tanggalPublikasi}</li>
        <li><strong>Penerbit:</strong> {book.penerbit}</li>
        <li><strong>ID Buku:</strong> {book.id}</li>
      </ul>

      <div className="detail-actions">
        <Link to="/" className="btn small">Edit di Halaman Utama</Link>

        <button
          className="btn small danger"
          onClick={handleDelete}
        >
          Hapus Buku
        </button>
      </div>
    </main>
  );
}
