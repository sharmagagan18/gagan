import { useState, useCallback } from "react";
import Login, { type UserRole } from "./Login";
import Dashboard from "./Dashboard";
import AddBook from "./AddBook";
import ViewBooks from "./ViewBooks";
import StudentViewBooks from "./StudentViewBooks";
import MyBooks from "./MyBooks";
import IssueBook from "./IssueBook";
import ReturnBook from "./ReturnBook";
import Sidebar from "@/components/Sidebar";

const Index = () => {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem("library_logged_in") === "true");
  const [role, setRole] = useState<UserRole>(() => (localStorage.getItem("library_role") as UserRole) || "admin");
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = useCallback((r: UserRole) => {
    setRole(r);
    setLoggedIn(true);
    setActivePage("dashboard");
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("library_logged_in");
    localStorage.removeItem("library_role");
    setLoggedIn(false);
  }, []);

  if (!loggedIn) return <Login onLogin={handleLogin} />;

  // Render the correct component based on role + page
  const renderPage = () => {
    if (role === "admin") {
      switch (activePage) {
        case "dashboard": return <Dashboard role="admin" />;
        case "add": return <AddBook />;
        case "view": return <ViewBooks />;
        case "issue": return <IssueBook />;
        case "return": return <ReturnBook />;
        default: return <Dashboard role="admin" />;
      }
    } else {
      switch (activePage) {
        case "dashboard": return <Dashboard role="student" />;
        case "view": return <StudentViewBooks />;
        case "mybooks": return <MyBooks />;
        default: return <Dashboard role="student" />;
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar active={activePage} onNavigate={setActivePage} onLogout={handleLogout} role={role} />
      <main className="flex-1 p-8">
        {renderPage()}
      </main>
    </div>
  );
};

export default Index;
