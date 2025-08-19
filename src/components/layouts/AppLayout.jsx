// src/components/AppLayout.jsx
import React, { useEffect } from "react";
import { StatusBar, Style } from "@capacitor/status-bar";
import Navbar from "./Navbar";

const AppLayout = ({ children }) => {
  useEffect(() => {
    const setupStatusBar = async () => {
      try {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.show();
      } catch (err) {
        console.warn("StatusBar plugin not available in web preview");
      }
    };
    setupStatusBar();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 
                    pt-[env(safe-area-inset-top,0px)] 
                    pb-[env(safe-area-inset-bottom,0px)]">
      {/* محتوای اصلی */}
      <main className="flex-1 overflow-y-auto">{children}</main>

      {/* نوار ناوبری پایین */}
      <Navbar />
    </div>
  );
};

export default AppLayout;
