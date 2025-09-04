import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
    const goToAbout = () => {
        navigate("/about")
    }
  return (
    <>
      <h1>Welcome to home page</h1>
      <button onClick={goToAbout}>Go to about</button>
    </>
  );
};

export default Home;
// useNavigate