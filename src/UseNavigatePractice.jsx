import { useNavigate } from "react-router";

function UseNavigatePractice() {
  const navigate = useNavigate();

  function goToAbout() {
    navigate("/about");
  }

  return (
    <>
    <button onClick={goToAbout}>
      Go to About
    </button>

    <button onClick={() => navigate(-1)}>
  Go Back
</button>

<button onClick={() => navigate(1)}>
  Go Forward
</button>
 </>
  );
}

export default UseNavigatePractice;