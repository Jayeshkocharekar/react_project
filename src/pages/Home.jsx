import { Link } from "react-router-dom";
import Featured from "../components/Featured";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";

function Home() {
  return (
    <>
      {/* Hero Section */}

      <div
        className="h-[90vh] bg-cover bg-center flex flex-col justify-center items-center text-white text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb')",
        }}
      >
        <div className="bg-black/50 p-10 rounded-xl">

          <h1 className="text-5xl font-bold mb-4">
            Welcome to Cafe Shoppee ☕
          </h1>

          <p className="text-lg mb-6">
            Fresh Coffee • Delicious Snacks • Cozy Atmosphere
          </p>

          <Link to="/menu">
            <button className="bg-coffee px-6 py-3 rounded-lg hover:bg-[#5a3d2b] transition">
              Explore Menu
            </button>
          </Link>

        </div>
      </div>

      <Featured />
      <Gallery />
      <Testimonials />
    </>
  );
}

export default Home;