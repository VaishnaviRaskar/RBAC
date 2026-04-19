import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";

interface RoleGuardProps {
  role: string;
  children: ReactNode;
}

export default function RoleGuard({ role, children }: RoleGuardProps) {
  const userRole = localStorage.getItem("role");

  if (userRole !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}