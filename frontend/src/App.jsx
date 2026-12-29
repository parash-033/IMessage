import React from "react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

const App = () => {
  return (
    <div>
      <h1>Hello from forntend!</h1>

      <header>
        <Show when="signed-out">
          <SignInButton mode="model"/>
          <SignUpButton mode="model"/>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </div>
  );
};

export default App;
