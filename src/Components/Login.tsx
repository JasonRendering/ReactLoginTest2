import { useState } from "react";
import { isUserAlreadyRegistered } from "../LocalStorage";
import { getUser } from "../LocalStorage";
import { Link, useNavigate } from "react-router-dom";
import { updateActiveUser } from "../LocalStorage";

interface ILoginModel {
  username: string;
  password: string;
}

const Login = () => {
  const [data, setData] = useState<ILoginModel>({
    username: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = e.target.id;
    const value = e.target.value;

    setData({ ...data, [id]: value });
  };
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (data.username == "" || data.password == "") {
      alert("Please fill the form");
      return;
    }

    const user = getUser(data.username, data.password);
    if (user == null) {
      alert("Username or Password is not correct");
      return;
    }

    updateActiveUser(user);
    navigate("/home");
  };

  return (
    <>
      <div className="background">
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <form onSubmit={handleFormSubmit}>
        <h3>Login Here</h3>

        <label>Username</label>
        <input
          type="text"
          placeholder="Email"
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

        <button>Log In</button>
        <div className="social">
          <h4>Don't have an account?</h4>
          <Link to="/register">Register</Link>
        </div>
      </form>
    </>
  );
};

export default Login;
