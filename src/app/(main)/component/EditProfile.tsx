"use client";

import { useEffect, useState } from "react";
import { editProfile, profileData } from "../utils/EditProfile";
import { failureLoader, getLoginData, successLoader } from "../utils/utils";

export default function EditProfile({profile}:any) {
    const [bio,setBio]=useState("")
    const [gender,setGender]=useState("")
    const [image,setImage]=useState<File | null>(null);
    
    
    useEffect(() => {
  if (profile) {
    setBio(profile.bio || "");
    setGender(profile.gender || "");
  }
}, [profile]);
    const handleClick=async()=>{
      console.log("Button clicked");

        try {
          console.log("Inside try");
            const formData = new FormData();
            if (image) {
            formData.append("profileImage", image);
            }
            formData.append("bio", bio);
            formData.append("gender", gender);
             

            const response=await editProfile(formData);
             console.log("Response:", response);

            if(response.success){
                successLoader(response.message);
                 const modal = document.getElementById("EditProfile") as HTMLDialogElement;
                modal?.close();
                setBio("");
            }
            else{
              
                failureLoader(response.message);
            }
        } catch (error:any) {
          
         failureLoader(error.message)   
        }
         finally {
           console.log("Inside finally");
            const modal = document.getElementById("EditProfile") as HTMLDialogElement;
              console.log("Modal Found:", modal);
              console.log("Is Open:", modal?.open);
             modal?.close();
        }
    }
  return (
    <dialog id="EditProfile" className="modal">
      <div className="modal-box max-w-4xl rounded-3xl p-8">
        {/* Header */}
        <h3 className="text-3xl font-bold mb-8">
          Edit profile
        </h3>

        {/* Profile Card */}
        <div className="bg-base-200 rounded-3xl p-5 flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <img
              src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/${profile?.profileImage}`}
              alt="profile"
              className="w-20 h-20 rounded-full object-cover"
            />

            <div>
              <h4 className="font-bold text-xl">
                {profile?.user?.name}
              </h4>

            </div>
          </div>

         <div>
           <label className="btn btn-primary rounded-xl cursor-pointer">
            Change Photo

            <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                setImage(file);
                }
            }}
            />
          </label>
         </div>
          
        </div>

        {/* Website */}
        

        {/* Bio */}
        <div className="mb-8">
          <label className="font-bold text-2xl block mb-3">
            Bio
          </label>

          <textarea
            maxLength={150}
            rows={5}
            placeholder="Write your bio..."
            value={bio}
            onChange={(e)=>{setBio(e.target.value)}}
            className="textarea textarea-bordered w-full text-lg"
          />
        </div>

        <div className="mb-8">
          <label className="font-bold text-2xl block mb-3">
            Gender
          </label>
          <select 
           name="Gender" 
           className="select select-bordered w-full"
           value={gender}
           onChange={(e)=>{setGender(e.target.value)}}>

             <option value="Male">Male</option>
             <option value="Female">Female</option>
             <option value="">Others</option>

          </select>

        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <form method="dialog">
            <button className="btn btn-outline">
              Cancel
            </button>
          </form>

          <button className="btn btn-primary"
          onClick={handleClick}>
            Save Changes
          </button>
        </div>
      </div>
    </dialog>
  );
}