import { useNavigate } from "react-router-dom";

const LoginButton = () => {
  const navigate = useNavigate();

  const userLoginForm = () => {
    navigate("/user-login");
  };

  return (
    <>
      <input
        type="button"
        className="button"
        value="User Login Form"
        onClick={userLoginForm}
      />
    </>
  );
};

export default LoginButton;
