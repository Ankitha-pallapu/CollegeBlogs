import { Typography } from '@material-tailwind/react';
import React, { useContext } from 'react';
import myContext from '../../context/data/myContext';
import icon from '../../assets/new1.png';

function HeroSection() {
    const context = useContext(myContext);
    const { mode } = context;

    // More emojis to cover all around
    const emojiIcons = [
        "🎓", "💡", "📷", "🛠️", "🎨", "📘", "💻", "🧠", "🎭", "🧘", "📈", "🕒", "✍️", "📚", "💬", "🎶", "💖", "✏️", "🔬", "👜",
        "🌟", "🧪", "📱", "🎯", "🖼️", "🪄", "🎥", "🎤", "📖", "📌", "📎"
    ];

    return (
        <section
            className="relative overflow-hidden"
            style={{ background: mode === 'dark' ? 'rgb(30, 41, 59)' : '#30336b' }}
        >
            {/* Floating Emoji Background (spread across screen) */}
            {emojiIcons.map((icon, index) => (
                <span
                    key={index}
                    className="absolute text-white/20 animate-float"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        fontSize: `${Math.random() * 20 + 16}px`,
                        opacity: Math.random() * 0.3 + 0.2,
                        animationDuration: `${5 + Math.random() * 10}s`,
                        animationDelay: `${Math.random() * 5}s`,
                    }}
                >
                    {icon}
                </span>
            ))}

            {/* Hero Content */}
            <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col z-10 relative">
                <main className="text-center">
                    <div className="flex justify-center mb-4">
                        <img src={icon} alt="Univoices Logo" className="w-28 h-28 object-contain" />
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-white">UnivoicesBlog</h1>

                    <p className="sm:text-2xl text-lg font-extralight mt-2 text-white">
                        Connecting Minds, Sharing Stories
                    </p>
                </main>
            </div>
        </section>
    );
}

export default HeroSection;
