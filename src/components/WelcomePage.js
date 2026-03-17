import React from "react";
import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  // Fungsi navigasi untuk masing-masing tombol
  const handleNavigateCariHewan = () => {
    navigate("/home");
  };

  const handleNavigateAjukanHewan = () => {
    navigate("/submit-pet");
  };

  return (
    <div className="bg-[#FDE6D6] min-h-screen flex flex-col">
      {/* Header section */}
      <div className="relative w-full h-[60vh] bg-[#FED8B1]">
        <img
          src={require("../assets/images/bg.png")}
          alt="Adopt a pet banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Main content section */}
      <div className="flex flex-col items-center py-12 px-4">
        {/* Welcome Text */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-[#5C4033] drop-shadow-lg mb-4">
            Selamat Datang di Pet Adoption
          </h1>
          <p className="text-xl text-[#5C4033] max-w-2xl mx-auto drop-shadow-lg">
            Pet Adoption adalah platform untuk membantu Anda menemukan dan mengadopsi
            hewan peliharaan yang Anda inginkan!
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-6">
          <button
            onClick={handleNavigateCariHewan}
            className="bg-[#FED8B1] text-[#5C4033] px-8 py-4 rounded-lg shadow-md hover:bg-[#FDE6D6] transition-all transform hover:scale-105 font-medium"
          >
            Cari Hewan
          </button>
          <button
            onClick={handleNavigateAjukanHewan}
            className="bg-[#FED8B1] text-[#5C4033] px-8 py-4 rounded-lg shadow-md hover:bg-[#FDE6D6] transition-all transform hover:scale-105 font-medium"
          >
            Ajukan Hewan Adopsi
          </button>
        </div>
      </div>

      {/* Footer grid cards */}
      <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 p-8">
        {/* Example cards */}
        {[
          { name: "Coco", breed: "Border Collie", image: "Bella.jpg" },
          { name: "Molly", breed: "Cocker Spaniel", image: "Buddy.jpg" },
          { name: "Ollie", breed: "Labrador", image: "Speedy.jpg" },
          { name: "Charlie", breed: "Golden Retriever", image: "Goldie.jpg" },
          { name: "Bella", breed: "Poodle", image: "Speedy.jpg" },
        ].map((pet, index) => (
          <div
            key={index}
            className="relative bg-white w-full h-72 rounded-lg shadow-md p-4 flex flex-col items-center"
          >
            {/* Love icon */}
            <div className="absolute top-2 right-2">
              <button className="bg-white p-2 rounded-full shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6 text-[#FF0000]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.363 4.21a1 1 0 00.95.69h4.434c.97 0 1.372 1.24.588 1.81l-3.588 2.607a1 1 0 00-.364 1.118l1.363 4.211c.3.92-.755 1.688-1.538 1.118l-3.588-2.607a1 1 0 00-1.176 0l-3.588 2.607c-.783.57-1.838-.198-1.538-1.118l1.363-4.211a1 1 0 00-.364-1.118L2.618 9.637c-.784-.57-.382-1.81.588-1.81h4.434a1 1 0 00.95-.69l1.363-4.21z"
                  />
                </svg>
              </button>
            </div>

            {/* Pet image */}
            <img
              src={require(`../assets/images/${pet.image}`)} // Ganti dengan path gambar Anda
              alt={pet.name}
              className="w-28 h-28 rounded-full mb-4 object-cover"
            />
            {/* Pet name */}
            <h2 className="text-lg font-bold text-[#5C4033]">{pet.name}</h2>
            {/* Pet breed */}
            <p className="text-sm text-gray-600">{pet.breed}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WelcomePage;
