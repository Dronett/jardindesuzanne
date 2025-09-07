import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

export default function Home() {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <div className="font-sans text-gray-800">
      <section className="relative h-[80vh] bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: "url('https://valleesdegavarnie.com/sites/valleesdegavarnie/files/styles/og_image/public/le-jardin-de-suzanne-argeles-gazost.jpg')" }}>
        <div className="bg-black/50 p-8 rounded-2xl text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Le Jardin de Suzanne</h1>
          <p className="text-lg mb-6">Laissez vos papilles prendre l’air au pied des Pyrénées</p>
          <a href="tel:+33582809878" className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl">
            <Phone className="mr-2"/> Réserver maintenant
          </a>
        </div>
      </section>

      <section className="p-10 max-w-4xl mx-auto">
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-2xl font-semibold mb-4">À propos</motion.h2>
        <p className="leading-relaxed mb-4">
          Un lieu cosy et convivial au cœur d’Argelès-Gazost, avec son jardin privé offrant une vue magnifique sur le Hautacam et la Villa Suzanne.
          Produits locaux, recettes maison, ambiance chaleureuse et généreuse… *Encore Merci, des gros bisous de Tata Suzanne !*
        </p>
      </section>

      <section className="bg-gray-50 p-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4">Carte & Formules</h2>
          <button onClick={() => setMenuVisible(!menuVisible)} className="px-4 py-2 border rounded-xl hover:bg-gray-100">
            {menuVisible ? "Masquer la carte" : "Voir la carte"}
          </button>
          {menuVisible && (
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="p-4 border rounded-xl bg-white">
                <h3 className="font-bold mb-2">Brunch & Tartines</h3>
                <p>De 9€ à 15€, produits locaux et faits maison.</p>
              </div>
              <div className="p-4 border rounded-xl bg-white">
                <h3 className="font-bold mb-2">Formules & Plats</h3>
                <p>Menus complets entre 20€ et 25€ — salades, bouillon thaï, pancakes…</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="p-10 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Horaires & Accès</h2>
        <p className="mb-2">📍 22 rue du Maréchal Foch, 65400 Argelès-Gazost</p>
        <p className="mb-2">🕒 Ouvert Lun, Mar, Ven, Sam, Dim : 11h – 18h</p>
        <p className="mb-4">❌ Fermé Mercredi & Jeudi</p>
        <a href="https://goo.gl/maps/Wr4d5eATFStW1R9r7" target="_blank" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl inline-block">Itinéraire Google Maps</a>
      </section>

      <section className="bg-gray-50 p-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4">Galerie & Insta</h2>
          <p className="mb-4">Découvrez nos plats du jour et l’ambiance du jardin en direct sur Instagram.</p>
          <a href="https://www.instagram.com/lejardindesuzanne65/" target="_blank" className="px-4 py-2 border rounded-xl hover:bg-gray-100 inline-block">Voir Instagram</a>
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center p-6">
        <p className="mb-2">☎️ +33 5 82 80 98 78 / +33 7 86 01 82 86</p>
        <p className="mb-2">© 2025 Le Jardin de Suzanne – Argelès-Gazost</p>
        <p>On se voit au jardin ? Votre future pause bonheur vous attend 🌿</p>
      </footer>
    </div>
  );
}