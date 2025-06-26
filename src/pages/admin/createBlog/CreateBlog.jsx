import React, { useState, useContext } from 'react';
import { BsFillArrowLeftCircleFill } from "react-icons/bs";
import myContext from '../../../context/data/myContext';
import { Link, useNavigate } from "react-router-dom";
import { Button, Typography } from "@material-tailwind/react";
import { Timestamp, addDoc, collection } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { fireDb, storage, auth } from '../../../firebase/FirebaseConfig';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

function CreateBlog() {
  const context = useContext(myContext);
  const { mode } = context;
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState({
    title: '',
    description: '',
    category: '',
    content: '',
    time: Timestamp.now(),
  });

  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const addPost = async () => {
    const user = auth.currentUser;
    if (!user) {
      toast.error('You must be logged in to create a blog.');
      return;
    }

    if (images.length === 0) {
      toast.error('Please upload at least one image.');
      return;
    }

    if (!blogs.title || !blogs.category || !blogs.content || !blogs.description) {
      toast.error('Please fill all required fields.');
      return;
    }

    const urls = await uploadImages(user.uid);
    await saveBlog(user.uid, urls);
  };

  const uploadImages = async (userId) => {
    const urls = [];
    for (const image of images) {
      const imageRef = ref(storage, `blogimages/${userId}/${Date.now()}_${image.name}`);
      const snapshot = await uploadBytes(imageRef, image);
      const url = await getDownloadURL(snapshot.ref);
      urls.push(url);
    }
    return urls;
  };

  const saveBlog = async (userId, imageUrls) => {
    const productRef = collection(fireDb, "blogPost");
    try {
      await addDoc(productRef, {
        ...blogs,
        images: imageUrls,
        userId,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      });
      navigate('/dashboard');
      toast.success('Post Added Successfully');
    } catch (error) {
      toast.error(error.message);
      console.error(error);
    }
  };

  return (
    <div className="relative min-h-screen flex justify-center items-start pt-10 px-4 sm:px-8 md:px-16 lg:px-24">
      {/* 🌌 Background Gradient Orbs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-120px] left-[-100px] w-[600px] h-[600px] bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-500 rounded-full blur-[150px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-200px] right-[0px] w-[600px] h-[600px] bg-gradient-to-tr from-fuchsia-400 to-indigo-600 rounded-full blur-[160px] opacity-35 animate-ping" />
        <div className="absolute top-[30%] left-[35%] w-[300px] h-[300px] bg-gradient-to-br from-cyan-400 to-indigo-400 opacity-20 rounded-full blur-[120px] animate-bounce-slow" />
      </div>

      {/* ✏️ Blog Form Container */}
      <div
        className="w-full max-w-5xl p-6 sm:p-10 rounded-xl shadow-lg"
        style={{
          background:
            mode === 'dark'
              ? 'linear-gradient(to right top, #0f2027, #203a43, #2c5364)'
              : 'linear-gradient(to right top, #ffffff, #d4e7f5, #b5d0f0)',
        }}
      >
        <div className="mb-6 flex items-center gap-3">
          <Link to="/dashboard">
            <BsFillArrowLeftCircleFill size={28} className="text-blue-800" />
          </Link>
          <Typography variant="h4" style={{ color: mode === 'dark' ? 'white' : '#1f2937' }}>
            Create Blog
          </Typography>
        </div>

        {/* Upload Images */}
        <div className="mb-5">
          <label className="block text-sm font-semibold mb-1">Upload Images</label>
          <input
            type="file"
            multiple
            className="w-full p-2 rounded-md bg-slate-100"
            onChange={handleImageChange}
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {images.map((img, index) => (
              <img
                key={index}
                src={URL.createObjectURL(img)}
                alt={`Preview ${index}`}
                className="w-full h-40 object-cover rounded-md"
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Enter Blog Title"
            className="w-full p-2 rounded-md bg-slate-100"
            onChange={(e) => setBlogs({ ...blogs, title: e.target.value })}
          />
        </div>

        {/* Category */}
        <div className="mb-4">
          <select
            className="w-full p-2 rounded-md bg-slate-100"
            value={blogs.category}
            onChange={(e) => setBlogs({ ...blogs, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="Academic & Career Growth">Academic & Career Growth</option>
            <option value="Project Innovations">Project Innovations</option>
            <option value="Travel & Campus Life">Travel & Campus Life</option>
            <option value="Personal Development & Motivation">Personal Development & Motivation</option>
            <option value="Creative Corner">Creative Corner</option>
            <option value="Peer Appreciation">Peer Appreciation</option>
          </select>
        </div>

        {/* Description */}
        <div className="mb-4">
          <textarea
            rows="3"
            placeholder="Short Description (1-2 lines)"
            className="w-full p-2 rounded-md bg-slate-100"
            value={blogs.description}
            onChange={(e) => setBlogs({ ...blogs, description: e.target.value })}
          />
        </div>

        {/* Rich Text Editor */}
        <div className="mb-6">
          <ReactQuill
            theme="snow"
            value={blogs.content}
            onChange={(content) => setBlogs({ ...blogs, content })}
            placeholder="Write your blog content here..."
            style={{ height: '200px', backgroundColor: '#fff' }}
          />
        </div>

        {/* Submit Button */}
        <Button
          className="w-full mt-6 py-2 text-white font-semibold rounded-md"
          style={{
            background: mode === 'dark' ? '#00b894' : '#1e3a8a',
          }}
          onClick={addPost}
        >
          Submit Blog
        </Button>
      </div>
    </div>
  );
}

export default CreateBlog;
