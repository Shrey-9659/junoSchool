import { useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate()
    const handlePrevPage = () => {
        navigate("-1")
    }
  return (
    <>
      <h1>Welcome to About page</h1>
      <button onClick={handlePrevPage}>Go to previous page</button>
    </>
  );
};

export default About;

// RRD -> Third Party Package
// --> Navigation
// BrowserRouter -> Routes -> Route
// Link -> to (attribute) 
// NavLink -> class : active
// Route -> path="*"
// Outlet -> Proper Layout -> Code readability
// useNavigate -> "/route" -- (-1) -> Previous Page
