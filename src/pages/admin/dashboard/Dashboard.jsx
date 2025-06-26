import React, { useContext, useEffect, useState } from "react";
import Layout from "../../../components/layout/Layout";
import myContext from "../../../context/data/myContext";
import { Button } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { FaCamera } from "react-icons/fa";

function Dashboard() {
  const context = useContext(myContext);
  const { mode, getAllBlog, deleteBlogs } = context;
  const navigate = useNavigate();

  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [profilePic, setProfilePic] = useState(user?.profilePic || "");

  const getAllUsers = () => {
    const usersStr = localStorage.getItem("users");
    return usersStr ? JSON.parse(usersStr) : {};
  };

  const saveAllUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  const updateUser = (updatedUser) => {
    const users = getAllUsers();
    users[updatedUser.userId] = updatedUser;
    saveAllUsers(users);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileToBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
      });

    try {
      const base64 = await fileToBase64(file);
      setProfilePic(base64);

      const updatedUser = { ...user, profilePic: base64 };
      updateUser(updatedUser);
    } catch (err) {
      console.error("Error reading file:", err);
    }
  };

  const filteredBlogs = getAllBlog.filter((blog) => user?.userId === blog.userId);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <Layout>
      {/* 🌈 Glowing background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-120px] left-[-80px] w-[500px] h-[500px] bg-gradient-to-br from-purple-400 via-pink-300 to-yellow-200 rounded-full blur-[150px] opacity-30 animate-pulse" />
        <div className="absolute top-[20%] right-[-100px] w-[400px] h-[400px] bg-gradient-to-br from-cyan-400 via-sky-300 to-indigo-500 rounded-full blur-[130px] opacity-40 animate-ping" />
        <div className="absolute bottom-[-100px] left-[20%] w-[600px] h-[600px] bg-gradient-to-tr from-pink-300 via-violet-400 to-indigo-600 rounded-full blur-[180px] opacity-30 animate-pulse delay-1000" />
      </div>

      <div className="py-10">
        {/* Profile Header */}
        <div className="flex flex-wrap justify-start items-center lg:justify-center gap-2 lg:gap-10 px-4 lg:px-0 mb-8">
          <div className="relative w-40 h-40">
            <img
              className="w-full h-full object-cover rounded-full border-2 border-pink-600 p-1"
              src={profilePic || "https://cdn-icons-png.flaticon.com/128/3135/3135715.png"}
              alt="profile"
            />
            <label className="absolute bottom-2 right-2 bg-white p-2 rounded-full cursor-pointer shadow-md">
              <FaCamera />
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleProfilePicChange}
              />
            </label>
          </div>

          <div>
            <h1 className="font-bold text-2xl mb-2" style={{ color: mode === "dark" ? "white" : "black" }}>
              {user?.name || "User Name"}
            </h1>
            <h2 className="font-semibold" style={{ color: mode === "dark" ? "white" : "black" }}>
              {user?.email || "Your Email"}
            </h2>
            <h2 className="font-semibold" style={{ color: mode === "dark" ? "white" : "black" }}>
              <span>Total Blogs: </span> {filteredBlogs.length}
            </h2>
            <div className="flex gap-2 mt-2">
              <Link to="/createblog">
                <Button
                  style={{
                    background: mode === "dark" ? "rgb(226, 232, 240)" : "rgb(30, 41, 59)",
                    color: mode === "dark" ? "black" : "white",
                  }}
                  className="px-8 py-2"
                >
                  Create Blog
                </Button>
              </Link>
              <Button
                onClick={logout}
                style={{
                  background: mode === "dark" ? "rgb(226, 232, 240)" : "rgb(30, 41, 59)",
                  color: mode === "dark" ? "black" : "white",
                }}
                className="px-8 py-2"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Blog Table */}
        <div className="container mx-auto px-4 max-w-7xl my-5">
          <div className="relative overflow-x-auto shadow-xl rounded-xl backdrop-blur-md bg-white/80 dark:bg-slate-800/80">
            <table className="w-full border border-white text-sm text-left text-gray-700 dark:text-gray-300">
              <thead
  className="text-xs"
  style={{
    background: mode === "dark" ? "white" : "rgb(30, 41, 59)",
  }}
>
  <tr className="text-white">
    <th className="px-6 py-3">S.No</th>
    <th className="px-6 py-3">Thumbnail</th>
    <th className="px-6 py-3">Title</th>
    <th className="px-6 py-3">Category</th>
    <th className="px-6 py-3">Date</th>
    <th className="px-6 py-3">Action</th>
  </tr>
</thead>

              <tbody>
                {filteredBlogs.length > 0 ? (
                  filteredBlogs.map((item, index) => {
                    const { id, thumbnail, date, title, category, images } = item;
                    const thumbnailSrc = thumbnail || images?.[0] || "https://via.placeholder.com/100";

                    return (
                      <tr key={id} className="border-b dark:border-gray-700">
                        <td className="px-6 py-4">{index + 1}</td>
                        <td className="px-6 py-4">
                          <img className="w-16 h-16 object-cover rounded-lg" src={thumbnailSrc} alt="thumb" />
                        </td>
                        <td className="px-6 py-4">{title}</td>
                        <td className="px-6 py-4">{category}</td>
                        <td className="px-6 py-4">{date}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => deleteBlogs(id)}
                            className="px-4 py-1 rounded-lg text-white font-bold bg-red-500 hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      <h1 className="text-lg">No Blogs Found</h1>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
