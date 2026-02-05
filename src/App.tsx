import React from "react";
import "./App.css";
import UserCard from "./UserCard";
import Card from "./Card";
import Welcome from "./Welcome";
import Greeting from "./Greeting";
import Notifications from "./Notifications";
import StatusMessage from "./StatusMessage";
import UserDashboard from "./UserDashboard";

function App() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <div>
        <StatusMessage status="loading" />
        <StatusMessage status="error" />
        <StatusMessage status="success" />
        <StatusMessage status="idle" />
      </div>
      <div>
        <UserDashboard role="admin" />
        <UserDashboard role="user" />
        <UserDashboard/>
      </div>
      <Card>
        <Welcome name="Sohan" />
        <h1>This is a card component</h1>
        <p>This is some content inside the card.</p>
      </Card>
      <Card onClick={() => alert("Card clicked!")}>
        <h3>Hello</h3>
        <Greeting />
        <button onClick={() => setCount(count + 1)}>+</button>
        <Notifications count={count} />
      </Card>
      <UserCard name="sohan" role="Developer" verified={true} />
      <UserCard name="rohan" role="vibe coder" verified={false} />
    </div>
  );
}

export default App;
