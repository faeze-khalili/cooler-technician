import React, { useState, useEffect } from "react";
import Drawer from "devextreme-react/drawer";
import Toolbar from "devextreme-react/toolbar";
import Button from "devextreme-react/button";
import TreeView from "devextreme-react/tree-view";

import { useNavigate } from "react-router-dom";
import "devextreme/dist/css/dx.material.blue.dark.css"; // استایل DevExtreme
import "./Sidebar.css"; // استایل سفارشی

const Sidebar = () => {
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // 🔹 چک کردن سایز صفحه برای ریسپانسیو
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔹 داده‌های سایدبار
  const menuItems = [
    { id: "home", text: "صفحه اصلی", icon: "home", path: "/" },
    { id: "dashboard", text: "داشبورد", icon: "home", path: "/dashboard" },
    {
      id: "user-area",
      text: "ناحیه کاربری",
      icon: "user",
      expanded: true,
      items: [
        { id: "profile", text: "پروفایل", icon: "card", path: "/dashboard/profile" },
        { id: "edit-user", text: "ویرایش اطلاعات", icon: "edit", path: "/dashboard/settings" },
        { id: "upload", text: "آپلود تصویر", icon: "image", path: "/dashboard/upload" },
      ],
    },
    {
      id: "orders",
      text: "سفارشات",
      icon: "cart",
      expanded: true,
      items: [
        { id: "all-orders", text: "همه سفارشات", icon: "todo", path: "/dashboard/orders" },
        { id: "completed-orders", text: "سفارشات تکمیل‌شده", icon: "check", path: "/dashboard/completed-orders" },
      ],
    },
    { id: "alerts", text: "اعلانات", icon: "bell", path: "/dashboard/Notifications" },
    { id: "support", text: "پشتیبانی", icon: "call", path: "/dashboard/support" },
    { id: "analytics", text: "داده‌ها و تحلیل‌ها", icon: "chart", path: "/dashboard/stats" },
  ];

  // 🔹 مدیریت کلیک روی آیتم‌های سایدبار
  const handleItemClick = (e) => {
    if (e.itemData.path) {
      navigate(e.itemData.path);
      if (isMobile) setIsDrawerOpen(false); // در موبایل بعد از کلیک بسته شود
    }
  };

  return (
    <div className="sidebar-container md:pt-20 bg-blue-900">
      {/* 🔥 دکمه باز کردن سایدبار در موبایل */}
      {isMobile && (
        <Toolbar className="mobile-toolbar ">
          <Button icon="menu" onClick={() => setIsDrawerOpen(!isDrawerOpen)} className="menu-button" />
        </Toolbar>
      )}

      {/* ✅ سایدبار به صورت Drawer */}
      <Drawer
        className="sidebar-drawer"
        opened={isDrawerOpen}
        closeOnOutsideClick={isMobile}
        openedStateMode={isMobile ? "overlap" : "shrink"}
        revealMode="slide"
      >
        <TreeView
          items={menuItems}
          dataStructure="tree"
          displayExpr="text"
          keyExpr="id"
          onItemClick={handleItemClick}
          className="sidebar-treeview"
        />
      </Drawer>
    </div>
  );
};

export default Sidebar;


