import React from "react";

const Greeting = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  return (
    <div>
      {isLoggedIn ? <h1>welcome back!</h1> : <h1>Please sign in</h1>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>{isLoggedIn ? "logout":"login"}</button>
    </div>
  );
};

export default Greeting;
