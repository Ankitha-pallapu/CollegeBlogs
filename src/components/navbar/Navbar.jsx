import React, { useContext, useState } from "react";
import {
    Navbar,
    Typography,
    IconButton,
    Avatar,
    Collapse,
    Menu,
    MenuHandler,
    MenuList,
    MenuItem,
} from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import myContext from "../../context/data/myContext";
import SearchDialog from "../searchDialog/SearchDialog";
import logo from "../../assets/new1.png";

export default function Nav() {
    const [openNav, setOpenNav] = useState(false);
    const [openCategoryMenu, setOpenCategoryMenu] = useState(false);
    const context = useContext(myContext);
    const { mode } = context;

    const user = JSON.parse(localStorage.getItem("user"));
    const isAdmin = user && user.role === "admin";
    const navigate = useNavigate();

    const categories = [
        { icon: "🎭", label: "SVECW Clubs" },
        { icon: "📘", label: "Academic & Career Growth" },
        { icon: "🛠️", label: "Project Innovations" },
        { icon: "✈️", label: "Travel & Campus Life" },
        { icon: "💡", label: "Personal Development & Motivation" },
        { icon: "🎨", label: "Creative Corner" },
        { icon: "🤝", label: "Peer Appreciation" },
    ];

    const handleCategoryClick = (label) => {
        navigate(`/allblogs?category=${encodeURIComponent(label)}`);
        setOpenCategoryMenu(false); // close menu after selection
    };

    const navList = (
        <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
            <Typography as="li" variant="small" className="p-1 font-normal text-white">
                <Link to={"/"} className="flex items-center">Home</Link>
            </Typography>
            <Typography as="li" variant="small" className="p-1 font-normal text-white">
                <Link to={"/allblogs"} className="flex items-center">Blogs</Link>
            </Typography>
            {!user && (
                <Typography as="li" variant="small" className="p-1 font-normal text-white">
                    <Link to={"/adminlogin"} className="flex items-center">Admin Login</Link>
                </Typography>
            )}
        </ul>
    );

    return (
        <Navbar
            className="sticky inset-0 z-20 h-max max-w-full border-none rounded-none py-2 px-4 lg:px-8 lg:py-2"
            style={{ background: "rgb(30, 41, 59)" }}
        >
            <div className="flex items-center justify-between text-white">
                {/* Left: Hamburger Menu + Logo */}
                <div className="flex items-center gap-4">
                    {/* Hamburger Icon for Categories */}
                    <Menu open={openCategoryMenu} handler={setOpenCategoryMenu}>
                        <MenuHandler>
                            <IconButton
                                className="h-10 w-10 rounded-lg"
                                style={{ background: "#57606f", color: "white" }}
                            >
                                {/* Heroicon: Menu */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.75 5.25h16.5M3.75 12h16.5M3.75 18.75h16.5"
                                    />
                                </svg>
                            </IconButton>
                        </MenuHandler>
                        <MenuList className="p-2 max-w-xs w-72">
                            <Typography className="font-semibold mb-2">Categories</Typography>
                            {categories.map((cat, index) => (
                                <MenuItem key={index} onClick={() => handleCategoryClick(cat.label)}>
                                    <span className="mr-2">{cat.icon}</span> {cat.label}
                                </MenuItem>
                            ))}
                        </MenuList>
                    </Menu>

                    {/* Logo */}
                    <Link to={"/"}>
                        <div className="flex items-center gap-2 cursor-pointer">
                            <img src={logo} alt="Univoices Logo" className="w-10 h-10 object-cover" />
                            <Typography className="text-xl font-bold text-white">Univoices</Typography>
                        </div>
                    </Link>
                </div>

                {/* Right Side: Nav + Search + Avatar + Mobile Toggle */}
                <div className="flex items-center gap-4">
                    {/* Desktop Nav */}
                    <div className="hidden lg:block">{navList}</div>

                    {/* Search Dialog */}
                    <SearchDialog />

                    {/* User Avatar */}
                    {user && (
                        <Link to={"/dashboard"}>
                            <Avatar
                                src={
                                    isAdmin
                                        ? "https://cdn-icons-png.flaticon.com/128/3135/3135715.png"
                                        : "https://cdn-icons-png.flaticon.com/128/1177/1177568.png"
                                }
                                alt="User"
                                withBorder
                                className="w-10 h-10"
                                style={{ border: "2px solid rgb(226, 232, 240)" }}
                            />
                        </Link>
                    )}

                    {/* Mobile Nav Toggle */}
                    <IconButton
                        className="ml-auto h-10 w-10 rounded-lg lg:hidden"
                        ripple={false}
                        onClick={() => setOpenNav(!openNav)}
                        style={{ background: "#57606f", color: "white" }}
                    >
                        {openNav ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </IconButton>
                </div>
            </div>

            {/* Mobile View Nav */}
            <Collapse open={openNav}>{navList}</Collapse>
        </Navbar>
    );
}
