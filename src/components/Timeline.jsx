import { motion } from 'framer-motion';
import imgConocimos from '../assets/imagenes/WhatsApp Image 2026-02-13 at 9.34.09 PM (4).jpeg';
import imgViaje from '../assets/imagenes/WhatsApp Image 2026-02-13 at 9.34.10 PM (1).jpeg';
import imgCita from '../assets/imagenes/WhatsApp Image 2026-02-13 at 9.34.10 PM (2).jpeg';

const Timeline = () => {
    const events = [
        { date: "Primer Día", title: "Cuando nos conocimos", desc: "Ese día el mundo se volvió un poquito más brillante.", icon: "✨", image: imgConocimos },
        { date: "Nuestra Cita", title: "Primera Cita", desc: "No podía dejar de sonreír (y sigo igual).", icon: "🍦", image: imgCita },
        { date: "Primer Viaje", title: "Nuestra primera aventura", desc: "Descubriendo nuevos lugares juntos.", icon: "✈️", image: imgViaje },
        { date: "Hoy", title: "San Valentín", desc: "Un año más de aventuras juntos.", icon: "❤️" },
    ];

    return (
        <div className="relative py-10 px-4">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-rose-200 rounded-full" />
            {events.map((ev, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className={`relative mb-12 flex items-center justify-between w-full ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}
                >
                    <div className="w-5/12" />
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-rose-400 rounded-full z-10 flex items-center justify-center text-sm shadow-md">
                        {ev.icon}
                    </div>
                    <div className="w-5/12 group">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white p-4 pb-8 rounded-sm shadow-xl border border-rose-50 relative transform transition-transform"
                            style={{ rotate: idx % 2 === 0 ? '-1deg' : '1deg' }}
                        >
                            {/* Polaroid-style photo */}
                            {ev.image && (
                                <div className="mb-4 overflow-hidden shadow-inner border border-rose-100 bg-gray-50 aspect-[4/3]">
                                    <img
                                        src={ev.image}
                                        alt={ev.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                            )}

                            <div className="px-2">
                                <span className="text-rose-400 font-bold text-[10px] uppercase tracking-[0.2em] block mb-1">
                                    {ev.date}
                                </span>
                                <h3 className="text-xl font-serif text-rose-600 mb-2">{ev.title}</h3>
                                <p className="text-gray-600 text-sm italic leading-relaxed">
                                    "{ev.desc}"
                                </p>
                            </div>

                            {/* Decorative tape */}
                            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-rose-100/40 transform ${idx % 2 === 0 ? 'rotate-2' : '-rotate-1'} pointer-events-none`} />
                        </motion.div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Timeline;
