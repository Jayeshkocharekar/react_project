function Testimonials() {

  const reviews = [
    {
      name: "Rahul",
      review: "Amazing coffee and very cozy atmosphere!"
    },
    {
      name: "Sneha",
      review: "Best cappuccino in the city ☕"
    },
    {
      name: "Arjun",
      review: "Perfect place to relax and work."
    }
  ];

  return (

    <div className="py-16 bg-white">

      <h2 className="text-3xl font-bold text-center mb-10">
        What Our Customers Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8 px-10">

        {reviews.map((review, index) => (

          <div
            key={index}
            className="bg-gray-100 p-6 rounded-xl shadow"
          >

            <p className="mb-4">
              "{review.review}"
            </p>

            <h4 className="font-semibold">
              - {review.name}
            </h4>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Testimonials;