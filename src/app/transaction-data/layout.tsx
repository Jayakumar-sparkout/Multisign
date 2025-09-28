import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider,SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import ReduxProvider from "@/redux/provider";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
    
        <AppSidebar />

        
        <main className="flex-1 p-6">
          <ReduxProvider>
         <SidebarTrigger />
          {children}
          <Toaster />
          </ReduxProvider>
        </main>
      </div>
    </SidebarProvider>
  );
}
