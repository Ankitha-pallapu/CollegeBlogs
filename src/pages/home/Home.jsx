import React, { useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import HeroSection from '../../components/heroSection/HeroSection';

function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
     <Layout>
      {/* 🌌 Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Glowing blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-gradient-to-tr from-[#1e3a8a] via-blue-800 to-cyan-600 rounded-full blur-[150px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-150px] right-[10%] w-[600px] h-[600px] bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 rounded-full blur-[180px] opacity-30 animate-ping" />
        <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-gradient-to-tl from-blue-900 via-indigo-900 to-blue-700 rounded-full blur-[130px] opacity-25 animate-pulse" />

        {/* ✨ Sparkles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      <HeroSection />

      {/* 🌟 About Section */}
      <section className="px-4 py-8 md:px-16 lg:px-32 bg-slate-900 text-black text-center rounded-xl my-8 shadow-lg backdrop-blur-md bg-opacity-90">
        <h2 className="text-3xl font-bold mb-4">Welcome to Univoices 🎓</h2>
        <p className="text-lg leading-relaxed">
          Univoices is a dynamic platform crafted exclusively for students to express, inspire, and connect. 
          Whether you're sharing academic insights 📘, innovative projects 🧠, or just moments from campus life 🎒,
          this is your space to shine. Our aim is to empower every voice in the university to be heard and appreciated.
        </p>
      </section>

      {/* 📚 Categories Section */}
      <section className="px-4 py-8 md:px-16 lg:px-32">
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-800 dark:text-white">Explore Categories 🌟</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-indigo-100 dark:bg-indigo-900 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">📘 Academic & Career Growth</h3>
            <p>Tips, guidance, and experiences related to studies, internships, and future planning.</p>
          </div>

          <div className="bg-green-100 dark:bg-green-900 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">🛠️ Project Innovations</h3>
            <p>Showcase your technical, creative, or research projects and inspire others.</p>
          </div>

          <div className="bg-pink-100 dark:bg-pink-900 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">✈️ Travel & Campus Life</h3>
            <p>Share your college adventures, travel diaries, and fun moments from campus.</p>
          </div>

          <div className="bg-yellow-100 dark:bg-yellow-800 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">💡 Personal Development & Motivation</h3>
            <p>Stories and advice about growth, habits, productivity, and staying motivated.</p>
          </div>

          <div className="bg-purple-100 dark:bg-purple-900 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">🎨 Creative Corner</h3>
            <p>Poetry, sketches, photography, and any other forms of student creativity.</p>
          </div>

          <div className="bg-blue-100 dark:bg-blue-900 p-6 rounded-xl shadow-md hover:scale-105 transition-transform">
            <h3 className="text-xl font-semibold mb-2">🤝 Peer Appreciation</h3>
            <p>Give a shout-out to friends, mentors, or classmates who made a difference.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
