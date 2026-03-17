import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const pets = [
    {
      id: 1,
      name: "Buddy",
      description: "Friendly and playful.",
      age: 3,
      species: "Dog",
      gender: "Male",
      location: "Jakarta",
      ownerContact: "0812-3456-7890",
      image: "Buddy.jpg",
      price: "1.500.000",
    },
    {
      id: 2,
      name: "Whiskers",
      description: "Loves cuddles and naps.",
      age: 2,
      species: "Cat",
      gender: "Female",
      location: "Yogyakarta",
      ownerContact: "0812-1111-2222",
      image: "Whiskers.jpg",
      price: "1.000.000",
    },
    {
      id: 3,
      name: "Coco",
      description: "Lively and loves to chirp.",
      age: 1,
      species: "Bird",
      gender: "Male",
      location: "Bali",
      ownerContact: "0812-3333-4444",
      image: "Coco.jpg",
      price: "500.000",
    },
    {
      id: 4,
      name: "Speedy",
      description: "A quiet and easy-going companion.",
      age: 5,
      species: "Turtle",
      gender: "Unknown",
      location: "Surabaya",
      ownerContact: "0812-5555-6666",
      image: "Speedy.jpg",
      price: "1.300.000",
    },
    {
      id: 5,
      name: "Luna",
      description: "Energetic and loyal.",
      age: 4,
      species: "Dog",
      gender: "Female",
      location: "Bandung",
      ownerContact: "0812-7777-8888",
      image: "Luna.jpg",
      price: "1.800.000",
    },
    {
      id: 6,
      name: "Shadow",
      description: "Mysterious and independent.",
      age: 3,
      species: "Cat",
      gender: "Male",
      location: "Malang",
      ownerContact: "0812-9999-0000",
      image: "Shadow.jpg",
      price: "1.200.000",
    },
    {
      id: 7,
      name: "Goldie",
      description: "Graceful swimmer with a shiny coat.",
      age: 1,
      species: "Fish",
      gender: "Unknown",
      location: "Semarang",
      ownerContact: "0812-1234-5678",
      image: "Goldie.jpg",
      price: "1.500.000",
    },
    {
      id: 8,
      name: "Bella",
      description: "Sweet and loves to hop around.",
      age: 2,
      species: "Rabbit",
      gender: "Female",
      location: "Medan",
      ownerContact: "0812-8765-4321",
      image: "Bella.jpg",
      price: "1.800.000",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFE5D9] flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Daftar Hewan untuk Adopsi</h1>
      {/* Grid daftar hewan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pets.map((pet) => (
          <div
            key={pet.id}
            className="bg-white shadow-md rounded-lg p-4 text-center"
          >
            {/* Gambar hewan */}
            <img
              src={require(`../assets/images/${pet.image}`)}
              alt={pet.name}
              className="w-32 h-32 object-cover mx-auto rounded-lg mb-4"
            />
            {/* Nama hewan */}
            <h2 className="text-xl font-bold">{pet.name}</h2>
            {/* Deskripsi singkat */}
            <p className="text-gray-600 mb-2">{pet.description}</p>
            {/* Harga */}
            <p className="text-gray-800 font-bold mb-2">Harga: Rp {pet.price}</p>
            {/* Tombol navigasi ke halaman detail */}
            <button
              className="text-blue-500 hover:underline mt-2"
              onClick={() => navigate(`/details/${pet.id}`)}
            >
              Detail
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
