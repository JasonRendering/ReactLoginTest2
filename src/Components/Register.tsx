import { useState } from "react";
import {
  IUserModel,
  addNewUser,
  isUserAlreadyRegistered,
} from "../LocalStorage";

const Register = () => {
  const [data, setData] = useState<IUserModel>({
    name: "",
    username: "",
    password: "",
  });

  const [message, setMessage] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = e.target.id;
    const value = e.target.value;

    setData({ ...data, [id]: value });
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (data.name == "" || data.username == "" || data.password == "") {
      setMessage("Please fill the form");
      return;
    }

    if (isUserAlreadyRegistered(data.username)) {
      setMessage("User already exists");
      return;
    }

    addNewUser(data);
    setMessage("User registered successfully");

    setData({ name: "", username: "", password: "" });
  };

  return (
    <>
      <div className="background">
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <form onSubmit={handleFormSubmit}>
        <h3>Register Here</h3>

        <label>Name</label>
        <input
          type="text"
          placeholder="Name"
          id="name"
          value={data.name}
          onChange={handleInputChange}
        />
        <label>Username</label>
        <input
          type="text"
          placeholder="Username"
          id="username"
          value={data.username}
          onChange={handleInputChange}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          id="password"
          value={data.password}
          onChange={handleInputChange}
        />

        <button>Register</button>
        <div className="social">
          {message && <p>{message}</p>}
          <a href="/login">Login</a>
        </div>
      </form>
    </>
  );
};

export default Register;
