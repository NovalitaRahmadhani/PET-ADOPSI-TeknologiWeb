import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import animalsData from "../data/animals.json"; // Import data dari JSON

function AnimalDetail() {
  const { id } = useParams(); // Ambil `id` dari URL
  const navigate = useNavigate();
  const [pet, setPet] = useState(null); // State untuk menyimpan data hewan

  // Ambil data hewan berdasarkan ID saat komponen dimuat
  useEffect(() => {
    const foundPet = animalsData.find((animal) => animal.id === parseInt(id));
    setPet(foundPet); // Simpan data hewan ke state
  }, [id]);

  // Jika data tidak ditemukan, tampilkan pesan error
  if (!pet) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold mb-4">Hewan tidak ditemukan</h1>
        <button
          className="text-blue-500 hover:underline"
          onClick={() => navigate("/home")}
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  // Jika data ditemukan, tampilkan detail hewan
  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">Detail Hewan</h1>
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
        {/* Gambar hewan */}
        <img
          src={require(`../assets/images/${pet.image}`)} // Pastikan gambar ada di folder ini
          alt={pet.name}
          className="w-64 h-64 object-cover mx-auto rounded-lg mb-4"
        />
        {/* Nama dan detail hewan */}
        <h2 className="text-2xl font-bold mb-2">{pet.name}</h2>
        <p className="text-gray-700 mb-2">
          <strong>Deskripsi:</strong> {pet.description}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Jenis:</strong> {pet.species}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Umur:</strong> {pet.age} tahun
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Jenis Kelamin:</strong> {pet.gender}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Lokasi:</strong> {pet.location}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Kontak Pemilik:</strong> {pet.ownerContact}
        </p>
        {/* Tombol kembali ke halaman utama */}
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={() => navigate("/home")}
        >
          Kembali
        </button>
        {/* Tombol Pilih */}
        <button
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 ml-4"
          onClick={() =>
            navigate("/adoption-form", {
              state: { selectedPet: pet }, // Kirim data hewan ke halaman form
            })
          }
        >
          Pilih
        </button>
      </div>
    </div>
  );
}

export default AnimalDetail;
