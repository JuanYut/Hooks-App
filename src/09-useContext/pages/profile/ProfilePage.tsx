import { Button } from "@/components/ui/button";
import { UserContext } from "@/09-useContext/context/UserContext";
import { use } from "react";

export const ProfilePage = () => {
  const { user, logout } = use(UserContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl">Perfil</h1>
      <p>{user?.name}</p>
      <p>{user?.title}</p>
      <p>{user?.about}</p>
      <hr />

      <pre className="my-4-w[80%] overflow-x-auto">
        {JSON.stringify({ user }, null, 2)}
      </pre>

      <Button variant="destructive" onClick={logout}>
        Salir
      </Button>
    </div>
  );
};
