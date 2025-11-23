import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

import BookDetail from "./pages/BookDetail";

import { initialBooks } from "./data/dummyBooks";
import { generateId } from "./utils/idGenerator";

export default function App() {
  // Load books (localStorage atau dummyBooks)
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("bookshelf-najla-books");
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [editingBook, setEditingBook] = useState(null);

  // Sync ke localStorage
  useEffect(() => {
    localStorage.setItem("bookshelf-najla-books", JSON.stringify(books));
  }, [books]);

  // CREATE
  function addBook(data) {
    const newBook = { id: generateId(), ...data };
    setBooks(prev => [newBook, ...prev]);
  }

  // UPDATE
  function updateBook(id, updatedData) {
    setBooks(prev =>
      prev.map(b => (b.id === id ? { ...b, ...updatedData } : b))
    );
    setEditingBook(null);
  }

  // DELETE
  function deleteBook(id) {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;
    setBooks(prev => prev.filter(b => b.id !== id));
  }

  // START EDIT
  function startEdit(book) {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingBook(null);
  }

  return (
    <>
      <Navbar />

      <div className="container main-grid">
        <Routes>
          {/* Halaman Beranda */}
          <Route
            path="/"
            element={
              <>
                <section className="left">
                  <h2>{editingBook ? "Edit Buku" : "Tambah Buku Baru"}</h2>

                  <BookForm
                    onAdd={addBook}
                    onUpdate={updateBook}
                    editingBook={editingBook}
                    onCancel={cancelEdit}
                  />
                </section>

                <section className="right">
                  <h2>Daftar Buku</h2>

                  <BookList
                    books={books}
                    onEdit={startEdit}
                    onDelete={deleteBook}
                  />
                </section>
              </>
            }
          />

          {/* Halaman Detail Buku */}
          <Route
            path="/buku/:id"
            element={
              <BookDetail
                books={books}
                onDelete={deleteBook}
              />
            }
          />
        </Routes>
      </div>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} Bookshelf Najla
        </div>
      </footer>
    </>
  );
}
