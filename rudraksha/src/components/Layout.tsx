import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import LuxuryFooter from "@/components/LuxuryFooter";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col overflow-x-hidden">
    <Navbar />
    <main className="flex-1">{children}</main>
    <LuxuryFooter />
  </div>
);

export default Layout;
