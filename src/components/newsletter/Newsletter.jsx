import React from "react";

const Newsletter = () => {
  return (
    <section className="bg-primary-blue py-12 px-4 text-white text-center">
      
      <h2 className="text-xl font-bold">عضویت در خبرنامه</h2>
      <form className="mt-4">
        <input
          type="email"
          className="p-2 rounded text-gray-800"
          placeholder="ایمیل خود را وارد کنید"
        />
        <button className="bg-orange-500 text-white px-4 py-2 rounded ml-2">عضویت</button>
      </form>
    </section>
  );
};

export default Newsletter;
