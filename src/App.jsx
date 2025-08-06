import { useState } from "react";

import "./App.css";
import Table from "./components/Table";
import Form from "./components/Form";

function App() {
  //Capitalize component names

  //all components have to return some JSX-- thats it

  const [favLinks, setFavLinks] = useState([]);

  let handleNewSubmission = (data) => {
    setFavLinks([...favLinks, data]);
  };

  return (
    <div>
      <h1 className="testClass">Submit your fav links!</h1>

      <Form onNewSubmit={handleNewSubmission} />

      <Table links={favLinks} />
    </div>
  );
}

export default App;
