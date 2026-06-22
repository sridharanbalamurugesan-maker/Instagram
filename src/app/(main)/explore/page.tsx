"use client";

import { useEffect, useState } from "react";
import { followUser, getAllUsers } from "../utils/exploreApi";
import { getFollowing } from "../utils/followersApi";
import { failureLoader, successLoader } from "../utils/utils";

interface User {
    _id: string;
    name: string;
    isFollowing: boolean;
    profile?: {
        profileImage: string;
    };
}
export default function Explore(){
    const [users,setUsers]=useState<User[]>([]);
    // const [followed,setFollowed]=useState();
    useEffect(()=>{
        const fetch=async()=>{
            const usersResponse = await getAllUsers();
            const followingResponse = await getFollowing();

            if(usersResponse.success){
                const followingIds = new Set(
                    followingResponse?.success
                        ? followingResponse.data.map((user: User) => user._id)
                        : []
                );

                const usersWithFollowStatus = usersResponse.data.map((user: User) => ({
                    ...user,
                    isFollowing: followingIds.has(user._id),
                }));

                setUsers(usersWithFollowStatus);
            }
            // console.log("explore response",response);
        }
        fetch();
    },[])
    console.log("explore response",users);
    const handleFollow=async(id:string)=>{
        const selectedUser = users.find((user) => user._id === id);
        if (selectedUser?.isFollowing) {
            return;
        }

        try {
        
            const response=await followUser(id);
            console.log("current userId",response);
            if(response.success){
                // setFollowed(response.data);
                successLoader(response.message);
                setUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user._id === id
                        ? {
                              ...user,
                              isFollowing: true,
                          }
                        : user
                )
            );
            }
        } catch(error:any) {
            failureLoader(error.message);
        }
    }
    return(
     <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto px-4">

        <h1 className="text-3xl font-bold mb-6">
          Explore People
        </h1>

        <div className="space-y-4">

          {users.map((user) => (

            <div
              key={user._id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 border border-gray-200"
            >
              <div className="flex items-center justify-between p-5">

                {/* Left Side */}
                <div className="flex items-center gap-4">

                  <img
                    src={user.profile?.profileImage
                        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/${user.profile?.profileImage}`
                        : "/profile.png"
                    }
                    alt={user.name}
                    className="w-16 h-16 rounded-full object-cover border"
                  />

                  <div>

                    <h2 className="font-semibold text-lg">
                      {user.name}
                    </h2>

                    <p className="text-gray-500 text-sm">
                      @{user.name.toLowerCase()}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Suggested for you
                    </p>

                  </div>

                </div>

                {/* Right Side */}

                <button
            disabled={user.isFollowing}
            onClick={() => handleFollow(user._id)}
            className={
                user.isFollowing
                    ? "bg-gray-300 text-black px-5 py-2 rounded-lg cursor-not-allowed"
                    : "bg-blue-500 text-white px-5 py-2 rounded-lg"
            }
                        >
                    {user.isFollowing ? "Following" : "Follow"}
                </button>

              </div>
            </div>

          ))}

        </div>

      </div>
    </div>
  );
}
