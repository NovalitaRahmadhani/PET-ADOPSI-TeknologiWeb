import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AdoptionForm() {
  const location = useLocation();
  const navigate = useNavigate();

  // Ambil data hewan dari state
  const { selectedPet } = location.state || {};

  // State untuk menyimpan input formulir
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    email: "",
    phoneNumber: "",
    bankAccount: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handler untuk perubahan input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handler untuk submit formulir
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    // Simulasi pengolahan data (bisa dihubungkan ke API jika diperlukan)
    setTimeout(() => {
      navigate("/home"); // Kembali ke beranda setelah 3 detik
    }, 3000);
  };

  // Jika tidak ada hewan yang dipilih
  if (!selectedPet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Tidak ada hewan yang dipilih.</h1>
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={() => navigate("/home")}
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  // Tampilan formulir
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Formulir Adopsi Hewan</h1>
      {isSubmitted ? (
        <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg text-center">
          <h2 className="text-2xl font-bold text-green-500 mb-4">
            Terimakasih!
          </h2>
          <p>Adopsi hewan akan segera diproses.</p>
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
          <p className="text-gray-700 mb-4">
            Anda sedang mengajukan adopsi untuk hewan:{" "}
            <span className="font-bold">{selectedPet.name}</span>
          </p>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Masukkan nama Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Alamat Lengkap
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Masukkan alamat lengkap Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Alamat Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Masukkan email Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Nomor Telepon
              </label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Masukkan nomor telepon Anda"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-bold mb-2">
                Nomor Rekening
              </label>
              <input
                type="text"
                name="bankAccount"
                value={formData.bankAccount}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                placeholder="Masukkan nomor rekening Anda"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Beli
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdoptionForm;
