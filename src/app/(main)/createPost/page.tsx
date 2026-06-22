"use client";

import { useState } from "react";
import { createPost } from "../utils/postApi";
import { failureLoader, successLoader } from "../utils/utils";

export default function CreatePost() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const handleImageChange = (e:any) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    try {
        
    if (!image) {
      alert("Please select an image");
      return;
    }

    console.log({
      caption,
      image,
    });
    const formData=new FormData();

    formData.append("caption",caption);
    if(image){
        formData.append("media",image);
    }

    const response=await createPost(formData);
    if(response.success){
        successLoader(response.message);
        setCaption('');
        setImage(null);
        setPreview('');
    }
    else{
        failureLoader(response.message);
    }
    } catch (error:any) {
        failureLoader(error.message);
    }

  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-[450px]"
      >
        <h1 className="text-2xl font-bold mb-5 text-center">
          Create Post
        </h1>

        <div className="mb-4">
          <label className="block mb-2">
            Caption
          </label>

          <textarea
            value={caption}
            onChange={(e) =>setCaption(e.target.value)}
            placeholder="Write a caption..."
            className="w-full border p-3 rounded-lg"
            rows={4}
          />
        </div>


       <div className="mb-4">
                <label className="block mb-2">
                    Upload Media
                </label>

                <label
                    htmlFor="media"
                    className="flex items-center justify-center w-full p-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-gray-50 transition"
                >
                    {image ? image.name : "Choose Image or Video"}
                </label>

                <input
                    id="media"
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleImageChange}
                    className="hidden"
                />
             </div>


        {preview && (
          <div className="mb-4">
            <img
              src={preview}
              alt="preview"
              className="w-full h-50 object-cover rounded-lg"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-lg"
        >
          Create Post
        </button>
      </form>

    </div>
  );
}