import { SignInAuthScreen } from "@firebase-oss/ui-react";
import Navbar from "../components/Navbar";
import { GoogleSignInButton } from "@firebase-oss/ui-react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../components/store";
export default function Login() {
  const navigate = useNavigate();
  const setUser = useUser((state) => state.setUser);
  return (
    <>
      <div className="h-screen col grid-rows-[auto_1fr] w-screen">
        <Navbar></Navbar>
        <div className="flex flex-col items-center py-40 gap-10">
          <SignInAuthScreen></SignInAuthScreen>
          <GoogleSignInButton
            onSignIn={(res) => {
              console.log(res.user);
              setUser(res.user);
              navigate("/");
            }}
          ></GoogleSignInButton>
          <a
            className="text-white text-sm font-semibold"
            onClick={() => {
              navigate("/register");
            }}
          >
            Want to Register Email? Click Here
          </a>
        </div>
      </div>
    </>
  );
}
