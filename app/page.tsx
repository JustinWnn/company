import { FaUtensils, FaShippingFast, FaUsers } from 'react-icons/fa';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <section className="bg-yellow-400 text-gray-800 min-h-screen flex items-center pt-24 md:pt-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
              Welcome to Los Pollos Hermanos
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-xl">
              Where something delicious is always cooking. Perfection is our standard.
            </p>
            <a href="#services" className="bg-red-600 text-white font-bold py-3 px-8 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 inline-block">
              Discover Our Services
            </a>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <Image
              src="/gustavo.png"
              alt="Gustavo Fring presenting Los Pollos Hermanos"
              width={450}
              height={450}
              priority
            />
          </div>

        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">About Us</h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Restoran ayam goreng terbaik di seluruh multiverse. Los Pollos Hermanos didirikan oleh Gus Fring pada tahun 2006, dimulai dari gerobak kecil hingga memiliki outlet hampir di seluruh semesta. Kami selalu memberikan pengalaman terbaik untuk pelanggan kami dengan cita rasa ayam goreng yang mewah tapi tetap ekonomis.
           </p>
        </div>
      </section>

      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800">Our Services</h2>
            <p className="text-gray-600 mt-2">Kita tidak menawarkan ayam goreng saja.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <FaUtensils className="text-yellow-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Exceptional Dining</h3>
              <p className="text-gray-600">
                Kami memberikan pengalaman bersantap yang tak tertandingi dengan menu ayam goreng dengan campuran bumbu rahasia.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <FaShippingFast className="text-yellow-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Discreet Logistics</h3>
              <p className="text-gray-600">
                Distribusi bahan kami dipastikan selalu segar. Untuk pengiriman ke suluruh multiverse kami akan pasti selalu menepati waktu sesuai pesanan 100%.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
              <FaUsers className="text-yellow-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Franchise Opportunities</h3>
              <p className="text-gray-600">
                Bergabunglah dengan keluarga Los Pollos Hermanos dan nikmati dukungan penuh dari kami untuk mengembangkan bisnis kalian.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}