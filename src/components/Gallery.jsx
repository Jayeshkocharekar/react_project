function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
  ];

  return (

    <div className="py-16 bg-gray-100">

      <h2 className="text-3xl font-bold text-center mb-10">
        Our Cafe ☕
      </h2>

      <div className="grid md:grid-cols-4 gap-6 px-10">

        {images.map((img, index) => (

          <img
            key={index}
            src={img}
            alt="cafe"
            className="rounded-xl shadow-md hover:scale-105 transition"
          />

        ))}

      </div>

    </div>

  );
}

export default Gallery;