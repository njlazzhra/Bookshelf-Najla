import React, { useEffect, useState } from "react";

export default function BookForm({ onAdd, onUpdate, editingBook, onCancel }) {
  // state terpisah untuk setiap input (controlled)
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [tanggalPublikasi, setTanggalPublikasi] = useState("");
  const [penerbit, setPenerbit] = useState("");

  useEffect(() => {
    if (editingBook) {
      setJudul(editingBook.judul || "");
      setPenulis(editingBook.penulis || "");
      setTanggalPublikasi(editingBook.tanggalPublikasi || "");
      setPenerbit(editingBook.penerbit || "");
    } else {
      resetForm();
    }
  }, [editingBook]);

  function resetForm() {
    setJudul("");
    setPenulis("");
    setTanggalPublikasi("");
    setPenerbit("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!judul.trim() || !penulis.trim() || !tanggalPublikasi || !penerbit.trim()) {
      alert("Semua field wajib diisi.");
      return;
    }

    const payload = {
      judul: judul.trim(),
      penulis: penulis.trim(),
      tanggalPublikasi,
      penerbit: penerbit.trim()
    };

    if (editingBook) {
      onUpdate(editingBook.id, payload);
      resetForm();
    } else {
      onAdd(payload);
      resetForm();
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Judul
          <input type="text" value={judul} onChange={e => setJudul(e.target.value)} placeholder="Judul buku" />
        </label>

        <label>
          Penulis
          <input type="text" value={penulis} onChange={e => setPenulis(e.target.value)} placeholder="Nama penulis" />
        </label>
      </div>

      <div className="form-row">
        <label>
          Tanggal Publikasi
          <input type="date" value={tanggalPublikasi} onChange={e => setTanggalPublikasi(e.target.value)} />
        </label>

        <label>
          Penerbit
          <input type="text" value={penerbit} onChange={e => setPenerbit(e.target.value)} placeholder="Penerbit" />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn primary" type="submit">{editingBook ? "Simpan" : "Tambah Buku"}</button>
        {editingBook ? (
          <button type="button" className="btn" onClick={() => { onCancel(); resetForm(); }}>Batal</button>
        ) : (
          <button type="button" className="btn" onClick={resetForm}>Reset</button>
        )}
      </div>
    </form>
  );
}
