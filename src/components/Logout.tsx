
import { useNavigate } from "@tanstack/react-router";
import { removeToken } from "../utils/AuthUtils";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate({ to: "/login" });
  };

  return <button onClick={handleLogout}>Logout</button>;
}