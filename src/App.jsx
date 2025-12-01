import React, { Suspense, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";

const Login = React.lazy(() => import("./pages/Login"));
const HRLogin = React.lazy(() => import("./pages/HRLogin"));
const ManagerLogin = React.lazy(() => import("./pages/ManagerLogin"));
const AdminLogin = React.lazy(() => import("./pages/AdminLogin"));

const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const EmployeeDashboard = React.lazy(() => import("./pages/EmployeeDashboard"));
const Employee = React.lazy(() => import("./pages/Employee"));
const AdminPayroll = React.lazy(() => import("./pages/Payroll"));
const EmployeePayroll = React.lazy(() => import("./pages/EmployeePayroll"));
const AdminLeave = React.lazy(() => import("./pages/Leave"));
const EmployeeLeaveRequest = React.lazy(() => import("./pages/EmployeeLeaveRequest"));
const HRLeaveRequests = React.lazy(() => import("./pages/HRLeaveRequests"));
const ManagerLeaveRequest = React.lazy(() => import("./pages/ManagerLeaveRequest"));
const Report = React.lazy(() => import("./pages/Report"));
const Attendance = React.lazy(() => import("./pages/Attendance"));
const HRDashboard = React.lazy(() => import("./pages/HRDashboard"));
const ManagerDashboard = React.lazy(() => import("./pages/ManagerDashboard"));
const HRPayroll = React.lazy(() => import("./pages/HRPayroll"));
const ManagerPayroll = React.lazy(() => import("./pages/ManagerPayroll"));
const EmployeeAttendance = React.lazy(() => import("./pages/EmployeeAttendance"));
const HRAttendance = React.lazy(() => import("./pages/HRAttendance"));
const ManagerAttendance = React.lazy(() => import("./pages/ManagerAttendance"));
const EmployeeTask = React.lazy(() => import("./pages/EmployeeTask"));
const HRTask = React.lazy(() => import("./pages/HRTask"));
const ManagerTask = React.lazy(() => import("./pages/ManagerTask"));
const AdminTask = React.lazy(() => import("./pages/AdminTask"));
const EmployeePerformance = React.lazy(() => import("./pages/EmployeePerformance"));
const HRPerformance = React.lazy(() => import("./pages/HRPerformance"));
const ManagerPerformance = React.lazy(() => import("./pages/ManagerPerformance"));
const AdminPerformance = React.lazy(() => import("./pages/AdminPerformance"));

function ProtectedRoute({ children }) {
  const userAuth = localStorage.getItem("auth");
  const adminAuth = localStorage.getItem("adminAuth");
  return userAuth || adminAuth ? children : <Navigate to="/login" />;
}

function AppContent() {
  const [isAuth, setIsAuth] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem("auth"));
    if (auth && auth.role) setUserRole(auth.role);
    else setUserRole(null);

    if (localStorage.getItem("auth") || localStorage.getItem("adminAuth")) {
      setIsAuth(true);
    }
  }, []);

  const handleLogin = (role) => {
    const auth = JSON.parse(localStorage.getItem("auth"));
    const userRoleFromAuth = auth && auth.role ? auth.role : role;
    setUserRole(userRoleFromAuth);
    setIsAuth(true);

    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("adminAuth");
    setIsAuth(false);
    setUserRole(null);
    navigate("/login");
  };

  const noSidebarRoutes = ["/", "/login", "/hrlogin", "/managerlogin", "/adminlogin"];

  return (
    <div className="dashboard-layout">
      {!noSidebarRoutes.includes(location.pathname) && (
        <Sidebar isAuth={isAuth} userRole={userRole} onLogout={handleLogout} />
      )}
      <div className="container">
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Login onLogin={handleLogin} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/hrlogin" element={<HRLogin onLogin={handleLogin} />} />
            <Route path="/managerlogin" element={<ManagerLogin onLogin={handleLogin} />} />
            <Route path="/adminlogin" element={<AdminLogin onAdminLogin={handleLogin} />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  {userRole === "employee" ? (
                    <EmployeeDashboard />
                  ) : userRole === "hr" ? (
                    <HRDashboard />
                  ) : userRole === "manager" ? (
                    <ManagerDashboard />
                  ) : (
                    <Dashboard />
                  )}
                </ProtectedRoute>
              }
            />

            <Route path="/admin/employee" element={<ProtectedRoute><Employee /></ProtectedRoute>} />
            <Route path="/admin/payroll" element={<ProtectedRoute><AdminPayroll /></ProtectedRoute>} />
            <Route path="/admin/leave" element={<ProtectedRoute><AdminLeave /></ProtectedRoute>} />
            <Route path="/admin/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
            <Route path="/admin/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
            <Route path="/admin/tasks" element={<ProtectedRoute><AdminTask /></ProtectedRoute>} />
            <Route path="/admin/performance" element={<ProtectedRoute><AdminPerformance /></ProtectedRoute>} />

            <Route path="/employee/leave" element={<ProtectedRoute><EmployeeLeaveRequest /></ProtectedRoute>} />
            <Route path="/employee/payroll" element={<ProtectedRoute><EmployeePayroll /></ProtectedRoute>} />
            <Route path="/employee/attendance" element={<ProtectedRoute><EmployeeAttendance /></ProtectedRoute>} />
            <Route path="/employee/tasks" element={<ProtectedRoute><EmployeeTask /></ProtectedRoute>} />
            <Route path="/employee/performance" element={<ProtectedRoute><EmployeePerformance /></ProtectedRoute>} />

            <Route path="/hr/leave" element={<ProtectedRoute><HRLeaveRequests /></ProtectedRoute>} />
            <Route path="/hr/payroll" element={<ProtectedRoute><HRPayroll /></ProtectedRoute>} />
            <Route path="/hr/attendance" element={<ProtectedRoute><HRAttendance /></ProtectedRoute>} />
            <Route path="/hr/tasks" element={<ProtectedRoute><HRTask /></ProtectedRoute>} />
            <Route path="/hr/performance" element={<ProtectedRoute><HRPerformance /></ProtectedRoute>} />

            <Route path="/manager/leave" element={<ProtectedRoute><ManagerLeaveRequest /></ProtectedRoute>} />
            <Route path="/manager/payroll" element={<ProtectedRoute><ManagerPayroll /></ProtectedRoute>} />
            <Route path="/manager/attendance" element={<ProtectedRoute><ManagerAttendance /></ProtectedRoute>} />
            <Route path="/manager/tasks" element={<ProtectedRoute><ManagerTask /></ProtectedRoute>} />
            <Route path="/manager/performance" element={<ProtectedRoute><ManagerPerformance /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
