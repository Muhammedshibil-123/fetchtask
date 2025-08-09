import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

function App() {
  const [qutoes, updatingqutoes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => updatingqutoes(data.quotes))
      .catch((err) => console.error(err));
  }, []);

  const fetchdata = qutoes.map((value) => {
    if (value.id <= 10) {
      return (
        <h1 id="btn" key={value.id}>
          {value.quote}
        </h1>
      );
    } else {
      return <h1 key={value.id}></h1>;
    }
  });

  return (
    <>
      <div>{fetchdata}</div>
    </>
  );
}

export default App;
