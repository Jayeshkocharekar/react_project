function Contact() {

  return (

    <div className="p-10">

      {/* Page Title */}

      <h1 className="text-4xl font-bold text-center mb-10">
        Contact Us ☕
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Contact Information */}

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Visit Our Cafe
          </h2>

          <p className="text-gray-600 mb-2">
            📍 Kolhapur, Maharashtra, India
          </p>

          <p className="text-gray-600 mb-2">
            📞 +91 98765 43210
          </p>

          <p className="text-gray-600 mb-6">
            ⏰ Open Daily: 8 AM – 10 PM
          </p>

          {/* Map */}

          <iframe
            title="cafe-location"
            className="w-full h-64 rounded-lg"
            src="https://maps.google.com/maps?q=kolhapur&t=&z=13&ie=UTF8&iwloc=&output=embed"
          ></iframe>

        </div>

        {/* Contact Form */}

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Send Us a Message
          </h2>

          <form className="flex flex-col gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded"
            />

            <textarea
              placeholder="Your Message"
              className="border p-3 rounded"
              rows="5"
            ></textarea>

            <button
              type="submit"
              className="bg-coffee text-white py-3 rounded hover:bg-[#5a3d2b]"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default Contact;