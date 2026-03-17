import React, { useState } from "react";

function SubmitPetPage() {
  const [pets, setPets] = useState([]); // State untuk menyimpan daftar hewan
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    description: "",
  }); // State untuk formulir

  const [isEditing, setIsEditing] = useState(false); // Mode edit
  const [editIndex, setEditIndex] = useState(null); // Indeks hewan yang sedang diedit

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      const updatedPets = pets.map((pet, index) =>
        index === editIndex ? form : pet
      );
      setPets(updatedPets);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setPets([...pets, form]);
    }
    setForm({ name: "", address: "", phone: "", description: "" });
  };

  const handleEdit = (index) => {
    setIsEditing(true);
    setEditIndex(index);
    setForm(pets[index]);
  };

  const handleDelete = (index) => {
    const updatedPets = pets.filter((_, i) => i !== index);
    setPets(updatedPets);
  };

  return React.createElement(
    "div",
    { className: "p-6 bg-[#FFE5D1] min-h-screen" }, // Warna latar sesuai
    React.createElement(
      "h1",
      { className: "text-2xl font-bold mb-4 text-center" },
      "Ajukan Hewan Adopsi"
    ),
    React.createElement(
      "form",
      {
        onSubmit: handleSubmit,
        className: "mb-6 space-y-4 max-w-md mx-auto",
      },
      React.createElement(
        "div",
        null,
        React.createElement(
          "label",
          { className: "block mb-2 font-semibold" },
          "Nama Hewan"
        ),
        React.createElement("input", {
          type: "text",
          name: "name",
          value: form.name,
          onChange: handleChange,
          required: true,
          className: "w-full px-4 py-2 border rounded-lg",
        })
      ),
      React.createElement(
        "div",
        null,
        React.createElement(
          "label",
          { className: "block mb-2 font-semibold" },
          "Alamat"
        ),
        React.createElement("input", {
          type: "text",
          name: "address",
          value: form.address,
          onChange: handleChange,
          required: true,
          className: "w-full px-4 py-2 border rounded-lg",
        })
      ),
      React.createElement(
        "div",
        null,
        React.createElement(
          "label",
          { className: "block mb-2 font-semibold" },
          "Nomor Telepon"
        ),
        React.createElement("input", {
          type: "text",
          name: "phone",
          value: form.phone,
          onChange: handleChange,
          required: true,
          className: "w-full px-4 py-2 border rounded-lg",
        })
      ),
      React.createElement(
        "div",
        null,
        React.createElement(
          "label",
          { className: "block mb-2 font-semibold" },
          "Deskripsi"
        ),
        React.createElement("textarea", {
          name: "description",
          value: form.description,
          onChange: handleChange,
          required: true,
          className: "w-full px-4 py-2 border rounded-lg",
        })
      ),
      React.createElement(
        "button",
        {
          type: "submit",
          className: "px-6 py-2 bg-[#FF9473] text-white rounded-lg hover:bg-[#FF7852]",
        },
        isEditing ? "Update Hewan" : "Ajukan Hewan"
      )
    ),
    React.createElement(
      "h2",
      { className: "text-xl font-bold mb-4" },
      "Daftar Hewan yang Diajukan"
    ),
    React.createElement(
      "div",
      { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" },
      pets.map((pet, index) =>
        React.createElement(
          "div",
          {
            key: index,
            className: "bg-white shadow-lg rounded-lg p-4 border border-gray-200",
          },
          React.createElement(
            "h3",
            { className: "text-lg font-bold" },
            pet.name
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            React.createElement("strong", null, "Alamat:"),
            ` ${pet.address}`
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            React.createElement("strong", null, "Nomor Telepon:"),
            ` ${pet.phone}`
          ),
          React.createElement(
            "p",
            { className: "text-sm text-gray-600" },
            React.createElement("strong", null, "Deskripsi:"),
            ` ${pet.description}`
          ),
          React.createElement(
            "div",
            { className: "mt-4 flex space-x-2" },
            React.createElement(
              "button",
              {
                onClick: () => handleEdit(index),
                className:
                  "px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600",
              },
              "Edit"
            ),
            React.createElement(
              "button",
              {
                onClick: () => handleDelete(index),
                className:
                  "px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600",
              },
              "Hapus"
            )
          )
        )
      )
    )
  );
}

export default SubmitPetPage;
