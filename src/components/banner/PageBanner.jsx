import React from "react";
import Breadcrumbs from "../breadcrumbs/Breadcrumbs";
import bannerback from "../../assets/img/backrule.png";

const PageBanner = ({ title, breadcrumbs }) => {
  return (
    <div
      className="pt-10 bg-gradient-to-r from-blue-950 to-blue-900 min-h-[500px] backdrop-blur-lg shadow-lg text-center text-white font-bold text-2xl md:text-4xl relative mt-[-150px] flex flex-col items-center justify-center px-1 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${bannerback})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div className="flex justify-center items-center">{title}</div>

      {/* مسیر راهنما */}
      <div className="text-sm text-white/90 backdrop-blur-sm p-2 mt-6 rounded-lg">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* عنوان */}
    </div>
  );
};

export default PageBanner;
