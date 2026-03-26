function Featured() {

  const coffees = [
    {
      name: "Cappuccino",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },
    {
      name: "Latte",
      img: "https://images.unsplash.com/photo-1521305916504-4a1121188589"
    },
    {
      name: "Espresso",
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
    }
  ];

  return (

    <div className="py-16 bg-white">

      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Coffee ☕
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10">

        {coffees.map((coffee, index) => (

          <div
            key={index}
            className="shadow-lg rounded-xl overflow-hidden hover:scale-105 transition"
          >

            <img
              src={coffee.img}
              alt={coffee.name}
              className="w-full h-60 object-cover"
            />

            <h3 className="text-center py-4 text-xl font-semibold">
              {coffee.name}
            </h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Featured;