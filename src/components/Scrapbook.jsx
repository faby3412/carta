import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';

const Scrapbook = () => {
    // Import all images from assets/imagenes
    const imageModules = import.meta.glob('../assets/imagenes/*.{png,jpg,jpeg,PNG,JPEG}', { eager: true });
    const images = Object.values(imageModules).map((mod) => mod.default);

    // Random rotation for polaroid effect
    const getRandomRotation = () => Math.random() * 10 - 5;

    return (
        <section className="mb-24 py-12">
            <h2 className="text-3xl font-bold text-center text-rose-500 mb-12 flex items-center justify-center gap-2">
                <Camera size={28} /> Nuestro Álbum de Recuerdos
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4">
                {images.map((img, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8, rotate: getRandomRotation() }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: (idx % 8) * 0.1 }}
                        whileHover={{ 
                            scale: 1.1, 
                            rotate: 0, 
                            zIndex: 50,
                            transition: { duration: 0.3 }
                        }}
                        className="bg-white p-3 pb-10 shadow-xl border border-rose-50 relative group cursor-pointer"
                        style={{ rotate: `${getRandomRotation()}deg` }}
                    >
                        <div className="overflow-hidden aspect-square bg-gray-100 mb-4">
                            <img 
                                src={img} 
                                alt={`Recuerdo ${idx + 1}`} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        
                        <div className="absolute bottom-3 left-0 right-0 text-center">
                            <Heart 
                                size={16} 
                                className="mx-auto text-rose-200 fill-rose-200 group-hover:text-rose-500 group-hover:fill-rose-500 transition-colors" 
                            />
                        </div>

                        {/* Tape effect */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-rose-100/40 transform -rotate-2 select-none pointer-events-none" />
                    </motion.div>
                ))}
            </div>
            
            <p className="text-center text-rose-400 mt-12 italic font-serif text-lg">
                Cada foto es un pedacito de mi corazón contigo... ✨
            </p>
        </section>
    );
};

export default Scrapbook;
