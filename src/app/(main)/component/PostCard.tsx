"use client";

import { useEffect, useState } from "react";
import {FaHeart,FaRegHeart, FaRegComment} from "react-icons/fa";
import { failureLoader, getLoginData, successLoader } from "../utils/utils";
import { likePost } from "../utils/likePostApi";
import { getComments, postComment } from "../utils/commentApi";


type Props = {
  post: any;
};

export default function PostCard({ post }: Props) {
    const[userId,setUserId]=useState("");
    const [liked, setLiked] = useState(post.likes.includes(userId));
    const [likes, setLikes] = useState(post.likes.length);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    // const [commentNum,setCommentNum]=useState(post.comments.length);
    useEffect(()=>{
        const  user=getLoginData();
         if (user) {
        setUserId(user._id);
        setLiked(post.likes.includes(user._id));
        }
    },[post]);
    
    const handleLike = async () => {
    const response = await likePost(post._id);
    console.log("like response",response);

    if(response.success){

        setLiked(response.isLiked);

        setLikes(response.likes);

    }
}
const handleCommentOpen=async()=>{
     if (showComments) {
        setShowComments(false);
        return;
    }
    setShowComments(true);
    const response=await getComments(post._id);
    // console.log("message response",response);
    setComments(response.data);
}
const payload={
    text:comment,
}
const handleComment=async()=>{
     const response=await postComment(post._id,payload);
     if(response.success){
        successLoader(response.message);
        setComment("");
        setShowComments(!showComments);
    }
    else{
        failureLoader(response.message);
    }

}
  return (
    <div className="bg-white rounded-xl shadow border max-w-md mx-auto mb-8 overflow-hidden">

    
      <div className="flex items-center p-4">
        <img
          src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${post?.user?.profile?.profileImage}`}
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />

        <h2 className="ml-3 font-semibold">
          {post?.user?.name}
        </h2>
      </div>

    
      {post.mediaType === "image" ? (
        <img
          src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${post.media}`}
          alt={post.caption}
          className="w-full h-[350px] object-cover"
        />
      ) : (
        <video
          controls
          className="w-full h-[350px] object-cover"
        >
          <source
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${post.media}`}
            type="video/mp4"
          />
        </video>
      )}

      <div className="p-4">
        <p>{post.caption}</p>
      </div>

      <div className="flex items-center gap-5 px-4 pb-3">

    <button onClick={handleLike}>
        {liked ? (
            <FaHeart className="text-red-500 text-2xl" />
        ) : (
            <FaRegHeart className="text-2xl" />
        )}
    </button>
    <span>{likes} likes</span>

    <button onClick={handleCommentOpen}>
        <FaRegComment className="text-2xl" />
    </button>

</div>

        {showComments && (
    <div className="border-t p-4">

        {/* Comments */}

        <div className="space-y-2 mb-4">

            {comments.map((item: any) => (
                <div key={item._id}>
                    <span className="font-semibold">
                        {item.user?.name}
                    </span>

                    <span className="ml-2">
                        {item.text}
                    </span>
                    <span className="ml-60 text-sm text-gray-500">
                    {new Date(item.createdAt).toLocaleDateString("en-GB")}
                    </span>
                </div>
            ))}

        </div>

        {/* Add Comment */}

        <div className="flex">

            <input
                type="text"
                value={comment}
                onChange={(e)=>setComment(e.target.value)}
                placeholder="Add a comment..."
                className="border flex-1 rounded-lg px-3 py-2"
            />

            <button
                className="ml-2 px-4 bg-blue-500 text-white rounded-lg"
                onClick={handleComment}
            >
                Post
            </button>

        </div>

    </div>
)}
      
    </div>
  );
}