"use client";
import { ChatBubbleLeftIcon, HomeIcon, MagnifyingGlassIcon, PlusCircleIcon, UserIcon } from "@heroicons/react/16/solid";
import { VideoCameraIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { BiNotification } from "react-icons/bi";
import { CiSettings } from "react-icons/ci";
import { LuLogOut } from "react-icons/lu";
import { RiVideoDownloadFill } from "react-icons/ri";
import { removeLoginData } from "./utils/utils";
import { useRouter } from "next/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const router=useRouter();
    const handleClick=async()=>{
        removeLoginData();
        router.replace('/login');

    }
  return (
    <div className="drawer lg:drawer-open">
      <input
        id="drawer"
        type="checkbox"
        className="drawer-toggle"
      />

      <div className="drawer-content">
        <div className="navbar bg-base-100 shadow">
          <label
            htmlFor="drawer"
            className="btn btn-square btn-ghost lg:hidden"
          >
            ☰
          </label>

          <h1 className="text-xl font-bold">
            Instagram 
          </h1>
        </div>

        <main className="p-4">
          {children}
        </main>
      </div>

      <div className="drawer-side">
        <label
          htmlFor="drawer"
          className="drawer-overlay"
        ></label>

        <ul className="menu bg-base-100 min-h-full w-72 p-6 space-y-0">
            <div className="p-6">
  <h1 className="text-3xl font-bold italic">
    Instagram
  </h1>
</div>
  <li>
    <Link
      href="/home"
     className="flex items-center gap-5 py-4 text-xl rounded-xl hover:bg-base-200"
    >
      <HomeIcon className="w-7 h-7" />
      <span>Home</span>
    </Link>
  </li>

  <li>
    <Link
      href="/profile"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <UserIcon className="w-7 h-7" />
      <span>Profile</span>
    </Link>
  </li>

  <li>
    <Link
      href="/explore"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <MagnifyingGlassIcon className="w-7 h-7" />
      <span>Explore</span>
    </Link>
  </li>

  <li>
    <Link
      href="/messages"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <ChatBubbleLeftIcon className="w-7 h-7" />
      <span>Messages</span>
    </Link>
  </li>
  <li>
    <Link
      href="/notification"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <BiNotification className="w-7 h-7" />
      <span>Notification</span>
    </Link>
  </li>
<li>
    <Link
      href="/createPost"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <PlusCircleIcon className="w-7 h-7" />
      <span>Create</span>
    </Link>
  </li>

  <li>
    <Link
      href="/reels"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <VideoCameraIcon className="w-7 h-7" />
      <span>Reels</span>
    </Link>
  </li>
  <li>
    <Link
      href="/setting"
      className="flex items-center gap-5 py-4 text-xl"
    >
      <CiSettings className="w-7 h-7" />
      <span>Setting</span>
    </Link>
  </li>
  <li>
    <button
      className="flex items-center gap-5 py-4 text-xl"
      onClick={handleClick}>
        <LuLogOut className="w-7 h-7" />
      <span>Logout</span>
      </button>
  </li>
</ul>
      </div>
    </div>
  );
}