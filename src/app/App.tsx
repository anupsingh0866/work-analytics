import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { Toaster } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { NotificationCenter } from './components/NotificationCenter';
import { ThemeProvider } from './context/ThemeContext';
import { SplashScreen } from './components/screens/SplashScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignupScreen } from './components/screens/SignupScreen';
import { OTPVerificationScreen } from './components/screens/OTPVerificationScreen';
import { ForgotPasswordScreen } from './components/screens/ForgotPasswordScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { ProjectsScreen } from './components/screens/ProjectsScreen';
import { ProjectDetailScreen } from './components/screens/ProjectDetailScreen';
import { TaskListScreen } from './components/screens/TaskListScreen';
import { CreateTaskScreen } from './components/screens/CreateTaskScreen';
import { TaskDetailScreen } from './components/screens/TaskDetailScreen';
import { TeamScreen } from './components/screens/TeamScreen';
import { TeamDetailScreen } from './components/screens/TeamDetailScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { EditProfileScreen } from './components/screens/EditProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { UserManagementScreen } from './components/screens/UserManagementScreen';
import { BottomNav } from './components/BottomNav';

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  // Screens where bottom nav should be shown
  const showBottomNav = ['/dashboard', '/projects', '/team', '/profile', '/users'].includes(location.pathname);

  return (
    <div className="flex h-screen w-full bg-gray-50 dark:bg-[#0a0a0f] text-gray-900 dark:text-white overflow-hidden">
      {showBottomNav && <BottomNav />}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {showBottomNav && (
          <header className="w-full bg-white/90 dark:bg-[#1a1a24]/90 backdrop-blur-xl border-b border-gray-200 dark:border-[#2a2a3e] px-8 py-4 flex items-center justify-between shrink-0 z-40">
            <div className="flex items-center gap-4">
              <Avatar className="w-10 h-10 border-2 border-purple-500">
                <AvatarImage src="" />
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-purple-700 text-white">JD</AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-2">
                <span className="text-gray-500 dark:text-gray-400 text-sm">Good Evening 👋</span>
                <span className="text-gray-900 dark:text-white font-semibold">John Doe</span>
              </div>
            </div>
            <NotificationCenter />
          </header>
        )}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'var(--toast-bg, #1e1e2e)',
              color: 'var(--toast-color, #fff)',
              border: '1px solid var(--toast-border, #2a2a3e)',
            },
          }}
        />
        <Layout>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/signup" element={<SignupScreen />} />
            <Route path="/otp-verification" element={<OTPVerificationScreen />} />
            <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
            <Route path="/projects" element={<ProjectsScreen />} />
            <Route path="/project/:id" element={<ProjectDetailScreen />} />
            <Route path="/tasks" element={<TaskListScreen />} />
            <Route path="/create-task" element={<CreateTaskScreen />} />
            <Route path="/task/:id" element={<TaskDetailScreen />} />
            <Route path="/team" element={<TeamScreen />} />
            <Route path="/team/:id" element={<TeamDetailScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/edit-profile" element={<EditProfileScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
            <Route path="/users" element={<UserManagementScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}