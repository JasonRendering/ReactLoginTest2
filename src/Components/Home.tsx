import { useEffect, useState } from "react";
import { IUserModel, getActiveUser } from "../LocalStorage";
import { useNavigate } from "react-router-dom";
import { deleteActiveUser } from "../LocalStorage";

const Home = () => {
  const [activeUser, setActiveUser] = useState<IUserModel | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = getActiveUser();
    if (data == null) {
      navigate("/login");
    }
    setActiveUser(data);
  }, []);

  const handleLogOut = () => {
    deleteActiveUser();
    navigate("/login");
  };
  return (
    <>
      <div style={{ color: "white" }}>Welcome {activeUser?.name}</div>
      <button onClick={handleLogOut}>Logout</button>
    </>
  );
};

export default Home;
