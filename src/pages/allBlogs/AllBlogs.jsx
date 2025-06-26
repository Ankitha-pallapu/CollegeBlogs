import React, { useContext, useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import myContext from "../../context/data/myContext";
import { collection, getDocs } from "firebase/firestore";
import { fireDb } from "../../firebase/FirebaseConfig";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function AllBlogs() {
  const context = useContext(myContext);
  const { mode, getAllBlog } = context;

  const [usersMap, setUsersMap] = useState({});
  const [selectedBlog, setSelectedBlog] = useState(null);

  const query = useQuery();
  const selectedCategory = query.get("category");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersSnapshot = await getDocs(collection(fireDb, "users"));
        const users = {};
        usersSnapshot.forEach((doc) => {
          users[doc.id] = doc.data();
        });
        setUsersMap(users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  const unwantedEmails = [
    "22b01a005d8@svecw.edu.in",
    "pallapuankitha@gmail.com",
    "verstappen@svecw.edu.in",
    "pallapuankitha79@svecw.edu.in",
    "saiyanamalamanda@gmail.com",
    "pallapuankitha79@gmail.com",
  ];

  const filteredBlogs = selectedCategory
    ? getAllBlog
        .filter((blog) => blog.category === selectedCategory)
        .filter((blog) => {
          const user = usersMap[blog.userId];
          return user && !unwantedEmails.includes(user.email);
        })
    : getAllBlog.filter((blog) => {
        const user = usersMap[blog.userId];
        return user && !unwantedEmails.includes(user.email);
      });

  const getUserForBlog = (userId) => {
    if (!userId) return { name: "Unknown User", email: "Email not available" };
    return usersMap[userId] || { name: "Unknown User", email: "Email not available" };
  };

  return (
    <Layout>
      {/* ✫ Blue Themed Animated Background with Sparkles */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Main blue blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-gradient-to-tr from-blue-400 via-blue-500 to-cyan-400 rounded-full blur-[150px] opacity-30 animate-pulse" />
        <div className="absolute top-[10%] right-[-150px] w-[500px] h-[500px] bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 rounded-full blur-[130px] opacity-25 animate-ping" />
        <div className="absolute bottom-[-200px] left-[30%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-300 via-cyan-400 to-blue-500 rounded-full blur-[180px] opacity-20 animate-pulse delay-1000" />

        {/* ✨ Sparkles */}
        {[...Array(20)].map((_, i) => (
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

      {/* Full Blog View */}
      {selectedBlog && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-xl max-w-3xl w-full p-6 overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedBlog.thumbnail || selectedBlog.images?.[0]}
              alt="blog-full"
              className="w-full max-h-[80vh] object-contain rounded-lg mb-4"
            />
            <h2 className="text-xl font-bold mb-2">{selectedBlog.title}</h2>
            <p className="italic text-sm mb-2">{selectedBlog.category}</p>
            {selectedBlog.description && (
              <p className="mb-4 text-sm">{selectedBlog.description}</p>
            )}
            <div>
              <p className="text-sm font-semibold">Posted by: {getUserForBlog(selectedBlog.userId).name}</p>
              <p className="text-sm">Email: {getUserForBlog(selectedBlog.userId).email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 p-4 md:p-10">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => {
            const imageToShow = blog.thumbnail || blog.images?.[0] || "https://via.placeholder.com/150";
            const blogUser = getUserForBlog(blog.userId);

            return (
              <div
                key={blog.id}
                className="border-2 rounded-xl shadow-xl p-4 cursor-pointer backdrop-blur-md bg-white/80 dark:bg-slate-800/80 transition-transform hover:scale-[1.02]"
                style={{
                  color: mode === "dark" ? "white" : "black",
                }}
                onClick={() => setSelectedBlog(blog)}
              >
                <img
                  src={imageToShow}
                  alt="blog"
                  className="w-full h-64 object-contain rounded-lg mb-4"
                />
                <h2 className="text-lg font-bold">{blog.title}</h2>
                <p className="text-sm font-medium italic mb-2">{blog.category}</p>
                {blog.description && (
                  <p className="text-sm mb-2">{blog.description}</p>
                )}
                <div className="border-t pt-2 text-sm">
                  <p className="font-semibold">Posted by: {blogUser.name}</p>
                  <p>Email: {blogUser.email}</p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center">
            <h1 className="text-xl font-semibold">No Blogs Found</h1>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default AllBlogs;
