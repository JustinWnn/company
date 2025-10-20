import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-4 space-x-6">
            <a href="#" aria-label="Link to our Twitter" className="hover:text-yellow-400"><FaTwitter size={24} /></a>
            <a href="#" aria-label="Link to our Facebook" className="hover:text-yellow-400"><FaFacebook size={24} /></a>
            <a href="#" aria-label="Link to our Instagram" className="hover:text-yellow-400"><FaInstagram size={24} /></a>
        </div>
        <p className="text-gray-400">&copy; {new Date().getFullYear()} Los Pollos Hermanos. Best Fried Chicken in the World</p>
        <p className="text-sm text-gray-500 mt-2">Justin 535240119</p>
      </div>
    </footer>
  );
};

export default Footer;