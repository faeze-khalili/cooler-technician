// import React from "react";
// import Breadcrumbs from "../breadcrumbs/Breadcrumbs";
// import defaultBackground from "../../assets/img/backrule.webp";

// const PageBanner = ({ title, description, backgroundImage }) => {
//   const background = backgroundImage || defaultBackground;

//   return (
//     <>
//       <link rel="preload" as="image" href={background} />

//       <div
//         className="pt-10 bg-gradient-to-r from-blue-950 to-blue-900 backdrop-blur-lg shadow-lg text-center text-white font-bold text-2xl md:text-4xl relative mt-[-150px] flex flex-col items-center justify-center px-1 sm:px-6 lg:px-8 min-h-[500px]"
//         style={{
//           backgroundImage: `url(${background})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           width: "100%",
//         }}
//       >
//         {/* عنوان */}
//         {title && (
//           <div className="flex justify-center p-4 items-center my-6 mt-14 text-secondary">
//             <h1>{title}</h1>
//           </div>
//         )}

//         {/* توضیح */}
//         {description && (
//           <div className="flex justify-center p-4 items-center text-xl md:text-2xl my-4 max-w-3xl text-white/90 leading-relaxed text-center">
//             <p>{description}</p>
//           </div>
//         )}      
//       </div>
//     </>
//   );
// };

// export default PageBanner;
import React from "react";
import Breadcrumbs from "../breadcrumbs/Breadcrumbs";
import bannerback from "../../assets/img/backrule.webp";

const PageBanner = ({ title, description, breadcrumbs }) => {
  return (
    <>
    <link rel="preload" as="image" href={bannerback} />

    <div
      className="pt-10 bg-gradient-to-r from-blue-950 to-blue-900 min-h-[500px] backdrop-blur-lg shadow-lg text-center text-white font-bold text-2xl md:text-4xl relative mt-[-150px] flex flex-col items-center justify-center px-1 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${bannerback})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        minHeight: "500px",
        width: "100%",
      }}

    >
      <div className="flex justify-center items-center my-6 mt-14 text-secondary">
        <h1>{title}</h1>
      </div>
      <div className="flex justify-center items-center text-2xl md:text-3xl my-8">
        <p>{description}</p>
      </div>

      {/* مسیر راهنما */}
      {/* <div className="text-sm text-white/90 backdrop-blur-sm p-2 mt-6 rounded-lg">
        <Breadcrumbs items={breadcrumbs} />
      </div> */}

      {/* عنوان */}
    </div>
    </>
  );
};

export default PageBanner;
