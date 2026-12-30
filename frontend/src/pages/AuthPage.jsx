import React from "react";
import {
  Show,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/react";

const AuthPage = () => {
  return (
    <div>
      <div>
      <h1 className="text-2xl bg-blue-400 text-red-400">Hello from forntend!</h1>

      <header>
        <Show when="signed-out">
          <SignInButton mode="modal"/>
          <SignUpButton mode="modal"/>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </div>
    </div>
  )
}

export default AuthPage
