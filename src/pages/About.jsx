function About() {

  return (

    <div className="p-10">

      {/* Page Title */}

      <h1 className="text-4xl font-bold text-center mb-10">
        About Cafe Shoppee ☕
      </h1>

      {/* Story Section */}

      <div className="grid md:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24"
          alt="Cafe Interior"
          className="rounded-xl shadow-lg"
        />

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Our Story
          </h2>

          <p className="text-gray-600 mb-4">
            Cafe Shoppee was created with one simple idea —
            to serve great coffee and create a warm place where
            people can relax, work, and connect with friends.
          </p>

          <p className="text-gray-600">
            We carefully select high-quality beans and prepare
            every drink with passion. From rich espresso to
            creamy lattes, every cup is crafted to give you
            the perfect coffee experience.
          </p>

        </div>

      </div>

      {/* Mission Section */}

      <div className="mt-16 text-center">

        <h2 className="text-3xl font-bold mb-6">
          Our Mission
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          Our mission is to bring people together over
          exceptional coffee and delicious food while
          creating a comfortable and inspiring environment
          for everyone who walks through our doors.
        </p>

      </div>

      {/* Why Choose Us */}

      <div className="grid md:grid-cols-3 gap-8 mt-16">

        <div className="bg-white shadow-lg p-6 rounded-lg text-center">

          <h3 className="text-xl font-semibold mb-2">
            Fresh Coffee
          </h3>

          <p className="text-gray-600">
            Freshly brewed coffee made from
            premium quality beans.
          </p>

        </div>

        <div className="bg-white shadow-lg p-6 rounded-lg text-center">

          <h3 className="text-xl font-semibold mb-2">
            Cozy Atmosphere
          </h3>

          <p className="text-gray-600">
            A relaxing space perfect for
            friends, work, and meetings.
          </p>

        </div>

        <div className="bg-white shadow-lg p-6 rounded-lg text-center">

          <h3 className="text-xl font-semibold mb-2">
            Delicious Food
          </h3>

          <p className="text-gray-600">
            Tasty snacks and desserts
            to pair perfectly with coffee.
          </p>

        </div>

      </div>

    </div>

  );

}

export default About;