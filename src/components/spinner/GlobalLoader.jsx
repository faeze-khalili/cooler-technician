import { useLoading } from "../../context/LoadingContext";
import { FadeLoader } from "react-spinners";

const GlobalLoader = () => {
  const { loading } = useLoading();

  if (!loading) return null; // اگه در حال لود نیست، چیزی نشون نده

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <FadeLoader size={100} color="#172554" />
    </div>
  );
};

export default GlobalLoader;
