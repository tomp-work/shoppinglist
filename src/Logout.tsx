import { Button } from "antd";
import { postLogout } from "./api";

const LogoutButton = () => {

  const handleLogout = () => {
    const logout = async () => {
      await postLogout()
    }
    logout()
  }

  return (
    <Button
      type="link"
      onClick={handleLogout}
    >
      Logout
    </Button>
  )
}

export default LogoutButton;