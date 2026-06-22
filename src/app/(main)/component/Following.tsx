"use client";

import { useEffect, useState } from "react";
import { getFollowing, unfollowUser } from "../utils/followersApi";
import { failureLoader } from "../utils/utils";

interface Users {
  _id: string;
  name: string;
  profile?: {
    _id: string;
    profileImage: string;
  };
}

export default function Following() {
  const [users, setUsers] = useState<Users[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const response = await getFollowing();
      console.log(response);

      if (response.success) {
        setUsers(response.data);
      }
    };

    fetch();
  }, []);
  const handleUnfollow=async(id:string)=>{
    try {
        const response=await unfollowUser(id);
        if (response.success) {
            setUsers((prev) => prev.filter((user) => user._id !== id));
            }
    } catch (error:any) {
        failureLoader(error.message);
    }
  }

  return (
    <dialog id="Following" className="modal">
      <div className="modal-box max-w-3xl">
        <h3 className="text-2xl font-bold mb-6">Following</h3>

        <div className="space-y-4 max-h-[400px] overflow-y-auto">
          {users.length > 0 ? (
            users.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={
                      user.profile?.profileImage
                        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/${user.profile.profileImage}`
                        : "/profile.png"
                    }
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <h2 className="font-semibold">{user.name}</h2>
                    <p className="text-sm text-gray-500">
                      @{user.name.toLowerCase()}
                    </p>
                  </div>
                </div>

                <button className="btn btn-sm btn-outline"
               onClick={() => handleUnfollow(user._id)}>
                Unfollow
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">
              No following found.
            </p>
          )}
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn">Close</button>
          </form>
        </div>
      </div>
    </dialog>
  );
}
