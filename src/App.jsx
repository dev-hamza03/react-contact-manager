import { useState } from "react";

const App = () => {
  const [userName, setuserName] = useState("");
  const [userNumber, setuserNumber] = useState("");
  const [Allusers, setAllusers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      name: userName,
      number: userNumber,
    };

    setAllusers([...Allusers, newUser]);

    setuserName("");
    setuserNumber("");
  };

  return (
    <div className="full-container">
      <div className="form-container">
        <h1>Create Contact</h1>

        <form className="contact-form" onSubmit={submitHandler}>
          <div className="form-group">
            <label>Enter name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              value={userName}
              onChange={(e) => setuserName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Enter your number</label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              required
              maxLength={10}
              value={userNumber}
              onChange={(e) => setuserNumber(e.target.value)}
            />
          </div>

          <button type="submit">Add Contact</button>
        </form>
      </div>

      <div className="list-container">
        <h2>Contacts</h2>

        {Allusers.length === 0 ? (
          <p>No contacts yet</p>
        ) : (
          Allusers.map((user) => (
            <div key={user.id} className="contact-item">
              <h4>{user.name}</h4>
              <p>{user.number}</p>
              <br />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;
