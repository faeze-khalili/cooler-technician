// import { useEffect } from "react";
// import { useLoading } from "../../context/LoadingContext";
// import { useLocation } from "react-router-dom";

// const PageLoader = () => {
//   const { setLoading } = useLoading();
//   const location = useLocation();

//   useEffect(() => {
//     setLoading(true);
//     const timeout = setTimeout(() => setLoading(false), 1000); // نمایش لودینگ برای 1 ثانیه
//     return () => clearTimeout(timeout);
//   }, [location]);

//   return null;
// };

// export default PageLoader;
import { FadeLoader } from "react-spinners";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <FadeLoader size={100} color="#172554" />
    </div>
  );
};

export default PageLoader;
