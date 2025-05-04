import React, { useState, useEffect } from "react";
import Drawer from "devextreme-react/drawer";
import Toolbar from "devextreme-react/toolbar";
import Button from "devextreme-react/button";
import TreeView from "devextreme-react/tree-view";
import { useNavigate, useLocation } from "react-router-dom";
import "devextreme/dist/css/dx.material.blue.light.css";
import "./Sidebar.css";
import { useSelector } from "react-redux";

const Sidebar = ({}) => {
  const user = useSelector((state) => state.profile.data);

  const navigate = useNavigate();
  const location = useLocation();

  const getDrawerState = () => {
    const savedState = localStorage.getItem("drawerState");
    return savedState ? JSON.parse(savedState) : true;
  };

  const [isDrawerOpen, setIsDrawerOpen] = useState(getDrawerState);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeItemId, setActiveItemId] = useState(null);

  const handleResize = () => setIsMobile(window.innerWidth < 768);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("drawerState", JSON.stringify(isDrawerOpen));
  }, [isDrawerOpen]);

  const menuItems = [
    { id: "dashboard", text: "داشبورد", icon: "home", path: "/dashboard" },
    {
      id: "user-area",
      text: "ناحیه کاربری",
      icon: "user",
      expanded: true,
      items: [
        {
          id: "profile",
          text: "پروفایل",
          icon: "card",
          path: "/dashboard/profile",
        },
        // {
        //   id: "edit-user",
        //   text: "ویرایش اطلاعات",
        //   icon: "edit",
        //   path: "/dashboard/settings",
        // },
        {
          id: "edit-serviceAreas",
          text: "ویرایش مناطق کاری",
          icon: "edit",
          path: "/dashboard/serviceAreas",
        },
      ],
    },
    {
      id: "orders",
      text: "سفارشات",
      icon: "cart",
      expanded: true,
      items: [
        {
          id: "all-orders",
          text: "همه سفارشات",
          icon: "orderedlist",
          path: "/dashboard/orders",
        },
        {
          id: "best-orders",
          text: "سفارشات نزدیک",
          icon: "gift",
          path: "/dashboard/BestOrder",
        },
        {
          id: "installation-form",
          text: "فرم نصب",
          icon: "ordersbox",
          path: "/dashboard/OrdersWithInstallation",
        },

        {
          id: "completed-orders",
          text: "سفارشات تکمیل‌شده",
          icon: "check",
          path: "/dashboard/completed-orders",
        },
      ],
    },
    // {
    //   id: "inventory",
    //   text: "انبار",
    //   icon: "box",  // مطمئن شو این آیکن در DevExtreme وجود دارد، یا تغییر بده
    //   expanded: true,
    //   items: [
    //     {
    //       id: "inventory-view",
    //       text: "مشاهده موجودی",
    //       icon: "find",
    //       path: "/dashboard/inventory/view",
    //     },
    //     {
    //       id: "inventory-add",
    //       text: "افزودن موجودی",
    //       icon: "plus",
    //       path: "/dashboard/inventory/add",
    //     },
    //     {
    //       id: "inventory-request",
    //       text: "درخواست کالا",
    //       icon: "check",
    //       path: "/dashboard/inventory/request",
    //     },
    //     {
    //       id: "inventory-return",
    //       text: "درخواست مرجوعی",
    //       icon: "undo",
    //       path: "/dashboard/inventory/request/return",
    //     },
    //     {
    //       id: "inventory-history",
    //       text: "تاریخچه و وضعیت درخواست",
    //       icon: "history",
    //       path: "/dashboard/inventory/history",
    //     },
    //   ],
    // },
    {
      id: "alerts",
      text: "اعلانات",
      icon: "bell",
      path: "/dashboard/Notifications",
    },
    {
      id: "support",
      text: "پشتیبانی",
      icon: "help",
      path: "/dashboard/support",
    },
    // {
    //   id: "analytics",
    //   text: "داده‌ها و تحلیل‌ها",
    //   icon: "chart",
    //   path: "/dashboard/stats",
    // },
  ];

  // تابعی برای پیدا کردن ID مناسب بر اساس مسیر
  const findMenuItemIdByPath = (items, path) => {
    for (const item of items) {
      if (item.path === path) return item.id;
      if (item.items) {
        const found = findMenuItemIdByPath(item.items, path);
        if (found) return found;
      }
    }
    return null;
  };

  useEffect(() => {
    const matchedId = findMenuItemIdByPath(menuItems, location.pathname);
    if (matchedId) setActiveItemId(matchedId);
  }, [location.pathname]);

  const handleItemClick = (e) => {
    if (e.itemData.path) {
      navigate(e.itemData.path);
      setActiveItemId(e.itemData.id);
      if (isMobile) {
        setTimeout(() => setIsDrawerOpen(false), 100); // 👈 تضمین بستن drawer بعد از ناوبری
      }
    }
  };

  return (
    <div className="sidebar-container backdrop-blur-lg bg-gradient-to-r from-blue-950 to-blue-900">
      {isMobile && (
        <Toolbar className="mobile-toolbar">
          <Button
            icon="menu"
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="menu-button"
          />
        </Toolbar>
      )}

      <Drawer
        className="sidebar-drawer"
        opened={isDrawerOpen}
        closeOnOutsideClick={isMobile}
        onOutsideClick={() => setIsDrawerOpen(false)}
        openedStateMode={isMobile ? "overlap" : "shrink"}
        revealMode="slide"
        animation={{ duration: 300, easing: "easeOut" }}
      >
        <div className="sidebar-profile flex flex-col items-center justify-center">
          <div className="profile-picture">
            <div className="profile-picture">
              {user?.Photo ? (
                <img
                  src={`data:image/jpeg;base64,${user.Photo}`}
                  alt="پروفایل"
                  className="rounded-full"
                  width="100%"
                  height="100%"

                />
              ) : (
                <div className="default-profile-icon">👤</div>
              )}
            </div>
          </div>
          <h3 className="username">{user?.FullName
 || "کاربر مهمان"}</h3>
        </div>
        <TreeView
          items={menuItems}
          dataStructure="tree"
          displayExpr="text"
          keyExpr="id"
          selectedItemKeys={[activeItemId]}
          onItemClick={handleItemClick}
          className="sidebar-treeview"
          focusStateEnabled={false}
          autoExpandAll={true}
        />
      </Drawer>
    </div>
  );
};

export default Sidebar;
