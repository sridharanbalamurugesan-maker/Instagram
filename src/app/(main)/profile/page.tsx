"use client";
import { useEffect, useState } from "react";
import { getLoginData } from "../utils/utils";
import EditProfile from "../component/EditProfile";
import { profileData } from "../utils/EditProfile";
import Followers from "../component/Followers";
import Following from "../component/Following";
import { getFollowers, getFollowing } from "../utils/followersApi";

interface User {
  name: string;
  email: string;
  profilePic?: string;
}
interface ProfileData {
  _id: string;
  bio: string;
  gender: string;
  user: string;
  profileImage:string;
}
export default function Profile() {
    const [user,setUser]=useState<User|null>(null);
    const [profile,setProfile]=useState<ProfileData | null>(null);
    const [followersCount, setFollowersCount] = useState(0);
    const [followingCount, setFollowingCount] = useState(0);
    const [activeTab, setActiveTab] = useState("posts");

    useEffect(()=>{
        const fetchUser = async () => {
          await Promise.resolve();
          const data=getLoginData();
          console.log("Data",data);
           if (data) {
             setUser(data);
               }
        }

        fetchUser();
    },[])

    useEffect(()=>{
        const data=async()=>{
            const response=await profileData();
            console.log("resss",response);
            if(response){
                return setProfile(response.data);
            }
        }
        data();
       
    },[])

    useEffect(() => {
      const fetchFollowCounts = async () => {
        const [followersResponse, followingResponse] = await Promise.all([
          getFollowers(),
          getFollowing(),
        ]);

        if (followersResponse?.success) {
          setFollowersCount(followersResponse.data.length);
        }

        if (followingResponse?.success) {
          setFollowingCount(followingResponse.data.length);
        }
      };

      fetchFollowCounts();
    }, []);
    console.log("profile",profile);
    

    const handleProfile=()=>{
        const modal = document.getElementById("EditProfile") as HTMLDialogElement;
                modal?.showModal();
    }
    const handleFollowers=()=>{
      const modal = document.getElementById("Followers") as HTMLDialogElement;
                modal?.showModal();
    }
     const handleFollowing=()=>{
      const modal = document.getElementById("Following") as HTMLDialogElement;
                modal?.showModal();
    }

   
  return (
    <div className="max-w-5xl mx-auto p-6">
      
      <div className="flex gap-16 items-center">
    
        <div>
          <img
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${profile?.profileImage}`}
            alt="profile"
            className="w-36 h-36 rounded-full object-cover"
          />
        </div>
                
        
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-2xl font-semibold">
              {user?.name}
            </h2>

            <button className="btn btn-sm" onClick={handleProfile}>
              Edit Profile
            </button>

            {/* <button className="btn btn-sm">
              View Archive
            </button> */}
          </div>

          
          <div className="flex gap-8 mb-4">
            <span>
              <strong>15</strong> posts
            </span>

            <span>
              <strong>{followersCount}</strong> <button onClick={handleFollowers}
              className="cursor-pointer hover:text-blue-500 transition">followers</button> 
            </span>

            <span>
              <strong>{followingCount}</strong> <button onClick={handleFollowing}
              className="cursor-pointer hover:text-blue-500 transition">following</button> 
            </span>
          </div>

          
          <div>
            <h3 className="font-semibold whitespace-pre-line">
             {profile?.bio}
            </h3>

          </div>
        </div>
      </div>

      
      <div className="divider mt-10"></div>


      <div className="flex justify-center gap-10 uppercase text-sm font-semibold">
        <button  onClick={() => setActiveTab("posts")} className="cursor-pointer">Posts</button>
        <button  onClick={() => setActiveTab("reels")} className="cursor-pointer">Reels</button>
        <button  onClick={() => setActiveTab("tagged")} className="cursor-pointer">Tagged</button>
      </div>

     <EditProfile
     profile={profile}/>

     <Followers/>

     <Following/>
     

     {activeTab === "posts" && (
      <div className="grid grid-cols-3 gap-1 mt-8">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square bg-gray-200"
          >
            <img
              src={`https://picsum.photos/300?random=${index}`}
              alt="post"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>)}
      
    </div>
  );
}
