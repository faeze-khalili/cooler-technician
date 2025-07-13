import React, { useState } from "react";
import Header from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import Container from "../../components/container/Container";
import PageBanner from "../../components/banner/PageBanner";
import NewsGrid from "./NewsGrid";
import Pagination from "./Pagination";
import fakeNews from "./fakeNews";
import BackToTopButton from "../../components/button/BackToTopButton";
import GlobalFloatingActions from "../../components/button/GlobalFloatingActions";
import NewsPhoto from "../../assets/img/News.jpg"

const NewsPage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = fakeNews.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const currentItems = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <Header />
      <main className="bg-blue-50 min-h-screen">
        <PageBanner
          title="اخبار و مقالات"
          description="جدیدترین اخبار و مقالات در زمینه فناوری کولر آبی و موتورهای BLDC"
          backgroundImage={NewsPhoto}
        />

        <div
          className="relative bg-blue-50 py-5 px-6 rounded-xl max-w-7xl mx-auto mt-5"
          data-aos="fade-up"
        >
          <Container>
            <section className="text-blue-900 py-12 px-4 sm:px-8 lg:px-20">
              <div className="max-w-7xl mx-auto space-y-12">
                {/* تیتر اصلی */}
                <div className="text-center">
                  <div className="relative flex items-center my-5 mt-[-50px]">
                    <h3 className="relative bg-white text-lg lg:text-2xl px-8 py-4 shadow-lg font-bold text-blue-900 text-right rounded-lg">
                      جدیدترین اخبار و مقالات{" "}
                    </h3>
                    <div className="absolute h-16 right-0 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-2xl"></div>
                  </div>
                </div>

                {/* Search Box */}
                <div className="mb-8">
                  <input
                    type="text"
                    placeholder="🔍 جستجو در بین مقالات..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1); // ریست صفحه هنگام سرچ
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
                  />
                </div>

                {/* Grid of Articles */}
                <NewsGrid articles={currentItems} />

                {/* Pagination */}
                {totalPages > 1 && (
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                )}
              </div>
            </section>
          </Container>
        </div>
      </main>

      <Footer />
      <BackToTopButton />
      <GlobalFloatingActions />
    </>
  );
};

export default NewsPage;
