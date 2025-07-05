// import React, { useState, useEffect } from "react";
// import Drawer from "devextreme-react/drawer";
// import Toolbar from "devextreme-react/toolbar";
// import Button from "devextreme-react/button";
// import TreeView from "devextreme-react/tree-view";
// import { useNavigate, useLocation } from "react-router-dom";
// import "devextreme/dist/css/dx.material.blue.light.css";
// import "./Sidebar.css";
// import { useSelector } from "react-redux";
// import {
//   BiQrScan, BiPackage, BiTimeFive, BiUser, BiLogOut, BiHistory, BiHome
// } from "react-icons/bi";

// const Sidebar = ({closeSidebar}) => {
//   const user = useSelector((state) => state.profile.data);

//   const navigate = useNavigate();
//   const location = useLocation();

//   const getDrawerState = () => {
//     const savedState = localStorage.getItem("drawerState");
//     return savedState ? JSON.parse(savedState) : true;
//   };

//   const [isDrawerOpen, setIsDrawerOpen] = useState(getDrawerState);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
//   const [activeItemId, setActiveItemId] = useState(null);

//   const handleResize = () => setIsMobile(window.innerWidth < 768);

//   useEffect(() => {
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("drawerState", JSON.stringify(isDrawerOpen));
//   }, [isDrawerOpen]);
//    const handleLogout = async () => {
//       try {
//         navigate("/login");
//         await dispatch(logout());
//         await dispatch(getGuestToken());
//       } catch (error) {
//         console.error("❌ خطا در خروج:", error);
//       }
//     };

//   const menuItems = [
//     { id: "dashboard", text: "داشبورد", icon: "home", path: "/dashboard" },
//     {
//       id: "user-area",
//       text: "ناحیه کاربری",
//       icon: "user",
//       expanded: true,
//       items: [
//         {
//           id: "profile",
//           text: "پروفایل",
//           icon: "card",
//           path: "/dashboard/profile",
//         },
//         // {
//         //   id: "edit-user",
//         //   text: "ویرایش اطلاعات",
//         //   icon: "edit",
//         //   path: "/dashboard/settings",
//         // },
//         {
//           id: "edit-serviceAreas",
//           text: "ویرایش مناطق کاری",
//           icon: "edit",
//           path: "/dashboard/serviceAreas",
//         },
//       ],
//     },
//     {
//       id: "orders",
//       text: "سفارشات",
//       icon: "cart",
//       expanded: true,
//       items: [
//         {
//           id: "all-orders",
//           text: "سفارشات فعلی",
//           icon: "orderedlist",
//           path: "/dashboard/orders",
//         },
//         {
//           id: "past-orders",
//           text: "سفارشات گذشته",
//           icon: "gift",
//           path: "/dashboard/past-orders",
//         },
//          {
//           id: "future-orders",
//           text: "سفارشات آینده",
//           icon: "gift",
//           path: "/dashboard/future-orders",
//         },

//         {
//           id: "installation-form",
//           text: "خروج",
//           icon: "BiLogOut",
//           path: "/logout",
//         },

//       ],
//     },
//   ];

//   // تابعی برای پیدا کردن ID مناسب بر اساس مسیر
//   const findMenuItemIdByPath = (items, path) => {
//     for (const item of items) {
//       if (item.path === path) return item.id;
//       if (item.items) {
//         const found = findMenuItemIdByPath(item.items, path);
//         if (found) return found;
//       }
//     }
//     return null;
//   };

//   useEffect(() => {
//     const matchedId = findMenuItemIdByPath(menuItems, location.pathname);
//     if (matchedId) setActiveItemId(matchedId);
//   }, [location.pathname]);

// const handleItemClick = (e) => {
//   if (e.itemData.path) {
//     navigate(e.itemData.path);
//     setActiveItemId(e.itemData.id);
//     if (isMobile && closeSidebar) {
//       setTimeout(() => closeSidebar(), 100);
//     }
//   }
// };


//   return (
//     <div className="sidebar-container py-4 px-2">
//       {isMobile && (
//         <Toolbar className="mobile-toolbar">
//           <Button
//             icon="menu"
//             onClick={() => setIsDrawerOpen(!isDrawerOpen)}
//             className="menu-button"
//           />
//         </Toolbar>
//       )}

//       <Drawer
//         className="sidebar-drawer"
//         opened={isDrawerOpen}
//         closeOnOutsideClick={isMobile}
//         onOutsideClick={() => setIsDrawerOpen(false)}
//         openedStateMode={isMobile ? "overlap" : "shrink"}
//         revealMode="slide"
//         animation={{ duration: 300, easing: "easeOut" }}
//       >
//         <div className="sidebar-profile flex flex-col items-center justify-center">
//           <div className="profile-picture">
//             <div className="profile-picture">
//               {user?.Photo ? (
//                 <img
//                   src={`data:image/jpeg;base64,${user.Photo}`}
//                   alt="پروفایل"
//                   className="rounded-full"
//                   width="100%"
//                   height="100%"

//                 />
//               ) : (
//                 <div className="default-profile-icon">👤</div>
//               )}
//             </div>
//           </div>
//           <h3 className="username">{user?.FullName
//  || "کاربر مهمان"}</h3>
//         </div>
//         <TreeView
//           items={menuItems}
//           dataStructure="tree"
//           displayExpr="text"
//           keyExpr="id"
//           selectedItemKeys={[activeItemId]}
//           onItemClick={handleItemClick}
//           className="sidebar-treeview"
//           focusStateEnabled={false}
//           autoExpandAll={true}
//         />
//       </Drawer>
//     </div>
//   );
// };

// export default Sidebar;

import React, { useState, useEffect } from "react";
import Drawer from "devextreme-react/drawer";
import Toolbar from "devextreme-react/toolbar";
import Button from "devextreme-react/button";
import TreeView from "devextreme-react/tree-view";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "devextreme/dist/css/dx.material.blue.light.css";
import "./Sidebar.css";
import {
  BiQrScan, BiPackage, BiTimeFive, BiUser, BiLogOut, BiHistory, BiHome
} from "react-icons/bi";
import { logout } from "../../redux/auth/authSlice";
import { getGuestToken } from "../../redux/auth/authThunks";

const Sidebar = ({ closeSidebar }) => {
  const user = useSelector((state) => state.profile.data);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // استفاده از state به جای localStorage
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [activeItemId, setActiveItemId] = useState(null);

  const handleResize = () => setIsMobile(window.innerWidth < 768);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      navigate("/login");
      await dispatch(logout());
      await dispatch(getGuestToken());
    } catch (error) {
      console.error("❌ خطا در خروج:", error);
    }
  };

  const menuItems = [
    { 
      id: "dashboard", 
      text: "داشبورد", 
      icon: "home", 
      path: "/dashboard" 
    },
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
          text: "سفارشات فعلی",
          icon: "orderedlist",
          path: "/dashboard/orders",
        },
        {
          id: "past-orders",
          text: "سفارشات گذشته",
          icon: "gift",
          path: "/dashboard/past-orders",
        },
        {
          id: "future-orders",
          text: "سفارشات آینده",
          icon: "gift",
          path: "/dashboard/future-orders",
        },
        {
          id: "logout",
          text: "خروج",
          icon: "remove",
          onClick: handleLogout,
        },
      ],
    },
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
  }, [location.pathname, menuItems]);

  const handleItemClick = (e) => {
    // اگر آیتم onClick داره، اون رو اجرا کن
    if (e.itemData.onClick) {
      e.itemData.onClick();
      return;
    }
    
    // اگر مسیر داره، navigate کن
    if (e.itemData.path) {
      navigate(e.itemData.path);
      setActiveItemId(e.itemData.id);
      if (isMobile && closeSidebar) {
        setTimeout(() => closeSidebar(), 100);
      }
    }
  };

  return (
    <div className="sidebar-container py-4 px-2">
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
          <h3 className="username">{user?.FullName || "کاربر مهمان"}</h3>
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