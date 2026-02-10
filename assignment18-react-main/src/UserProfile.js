import React from "react";

function UserProfile() {
  const user = {
    name: "Divya",
    email: "divya@gmail.com",
    role: "User"
  };

  return (
    <div>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default UserProfile;
