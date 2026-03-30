import { BookOpen, CheckCircle, ArrowRightLeft, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getStats } from "@/lib/bookStore";

interface DashboardProps {
  role?: "admin" | "student";
}

const Dashboard = ({ role = "admin" }: DashboardProps) => {
  const stats = getStats();
  const isStudent = role === "student";

  const cards = [
    { label: "Total Books", value: stats.total, icon: BookOpen, color: "bg-primary" },
    { label: "Available", value: stats.available, icon: CheckCircle, color: "bg-accent" },
    { label: "Issued", value: stats.issued, icon: ArrowRightLeft, color: "bg-warning" },
  ];

  return (
    <div>
      {isStudent ? (
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <GraduationCap className="w-7 h-7 text-accent-foreground" />
            <h1 className="text-2xl font-bold text-foreground">Welcome, Student</h1>
          </div>
          <p className="text-muted-foreground text-sm">Browse available books and check your issued books below.</p>
        </div>
      ) : (
        <h1 className="text-2xl font-bold text-foreground mb-6">Dashboard</h1>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="border-border shadow-sm">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{c.label}</p>
                  <p className="text-3xl font-bold text-foreground">{c.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
