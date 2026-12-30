import { SignUpAuthScreen } from "@firebase-oss/ui-react";
import Navbar from "../components/Navbar";
export default function Register() {
  return (
    <>
      <div className="h-screen col grid-rows-[auto_1fr] w-screen">
        <Navbar></Navbar>
        <div className="flex flex-col items-center py-40 gap-10">
          <SignUpAuthScreen></SignUpAuthScreen>
        </div>
      </div>
    </>
  );
}
