"use client";

import { followUser, unfollowUser } from "../utils/exploreApi";
import { useState } from "react";

interface User {
    _id: string;
    userName: string;
    profileImage: string;
    bio: string;
    isFollowing: boolean;
}

interface Props {
    user: User;
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

export default function UserCard({ user, setUsers }: Props) {

    const [loading, setLoading] = useState(false);

    const handleFollow = async () => {

        try {

            setLoading(true);

            if (user.isFollowing) {

                await unfollowUser(user._id);

                setUsers(prev =>
                    prev.map(u =>
                        u._id === user._id
                            ? { ...u, isFollowing: false }
                            : u
                    )
                );

            } else {

                await followUser(user._id);

                setUsers(prev =>
                    prev.map(u =>
                        u._id === user._id
                            ? { ...u, isFollowing: true }
                            : u
                    )
                );

            }

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }

    };

    return (

        <div className="flex items-center justify-between p-4 rounded-lg shadow bg-white">

            <div className="flex items-center gap-4">

                <img
                    src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${user.profileImage}`}
                    alt=""
                    className="w-14 h-14 rounded-full object-cover"
                />

                <div>

                    <h2 className="font-semibold">
                        {user.userName}
                    </h2>

                    <p className="text-sm text-gray-500">
                        {user.bio}
                    </p>

                </div>

            </div>

            <button
                disabled={loading}
                onClick={handleFollow}
                className={`btn btn-sm ${
                    user.isFollowing
                        ? "btn-outline"
                        : "btn-primary"
                }`}
            >

                {loading
                    ? "Loading..."
                    : user.isFollowing
                    ? "Following"
                    : "Follow"}

            </button>

        </div>

    );
}
