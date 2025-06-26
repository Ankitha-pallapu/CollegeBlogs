import React, { useContext } from 'react';
import myContext from '../../context/data/myContext';
import logo from '../../assets/icon3.png'; // update path as per your project structure

function Footer() {
    const context = useContext(myContext);
    const { mode } = context;

    return (
        <footer className="body-font" style={{ background: mode === 'dark' ? 'rgb(30, 41, 59)' : '#30336b' }}>
            {/* Left Content */}
            <div className="container px-5 py-3 mx-auto flex items-center sm:flex-row flex-col">
                {/* Blog Logo */}
                <div className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
                   
                    <span className="ml-3 text-xl text-white">Univoices@2025</span>
                    
                </div>
            </div>
        </footer>
    );
}

export default Footer;
