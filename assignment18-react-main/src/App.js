import React from "react";
import UserProfile from "./UserProfile";
import CartFunction from "./CartFunction";
import CartClass from "./CartClass";
import UsersList from "./UsersList";

function App() {
  return (
    <div>
      <h1>Assignment 18</h1>

      <hr />
      <UserProfile />

      <hr />
      <CartFunction />
      <CartClass />

      <hr />
      <UsersList />
    </div>
  );
}

export default App;
