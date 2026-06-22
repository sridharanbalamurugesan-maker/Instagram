"use client";

import { useEffect, useState } from "react";
import { getAllReels } from "../utils/reelsApi";
import { FaHeart, FaRegComment, FaShare } from "react-icons/fa";
import { FaVolumeMute, FaVolumeUp } from "react-icons/fa";

export default function Reels() {
  const [reels, setReels] = useState([]);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const fetchReels = async () => {
      const response = await getAllReels();

      if (response.success) {
        setReels(response.data);
      }
    };

    fetchReels();
  }, []);

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory">
      {reels.map((reel: any) => (
        <div
          key={reel._id}
          className="relative h-screen w-full flex justify-center items-center snap-start bg-black"
        >
          
          <video
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${reel.media}`}
            className="h-full object-cover"
            autoPlay
            muted={muted}
            loop
            controls
          />
          <button
            onClick={() => setMuted(!muted)}
            className="absolute top-5 right-5 bg-black/50 text-white p-3 rounded-full"
            >
            {muted ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
            </button>

          
          <div className="absolute right-5 bottom-32 flex flex-col gap-6 text-white items-center">
            <button>
              <FaHeart className="text-3xl" />
            </button>

            <span>{reel.likes.length}</span>

            <button>
              <FaRegComment className="text-3xl" />
            </button>

            <span>{reel.comments.length}</span>

            <button>
              <FaShare className="text-3xl" />
            </button>
          </div>

          
          <div className="absolute bottom-10 left-5 text-white">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${reel.user?.profile?.profileImage}`}
                className="w-10 h-10 rounded-full object-cover"
                alt=""
              />

              <span className="font-bold">
                {reel.user.name}
              </span>
            </div>

            <p>{reel.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );
}