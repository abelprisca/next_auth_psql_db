"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogOut } from "lucide-react";

import { Button } from "./ui/button";

export default function LogoutButton() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Logout failed");
        setIsLoggingOut(false);
        return;
      }

      toast.success("Logout successful!");

      router.replace("/login");
      router.refresh();

    } catch (error) {
      console.error("Logout error:", error);

      toast.error("Unable to logout. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return (
    <Button
      onClick={handleLogout}
      disabled={isLoggingOut}
      variant="destructive"
    >
      <LogOut className="mr-2 h-4 w-4" />

      {isLoggingOut ? "Logging out..." : "Logout"}
    </Button>
  );
}