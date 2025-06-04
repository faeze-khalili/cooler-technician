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
        />

        <Container>
          <section className="relative py-12 max-w-6xl px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white shadow-inner rounded-xl">
            <div className="max-w-7xl mx-auto">
              {/* Header Title */}
              <div className="relative flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <div className="h-12 w-2 bg-gradient-to-b from-secondary to-secondary rounded-r-xl mr-2" />
                  <h2 className="text-2xl lg:text-3xl font-bold text-blue-900">
                    جدیدترین اخبار و مقالات
                  </h2>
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
      </main>
      <Footer />
      <BackToTopButton />
      <GlobalFloatingActions />
    </>
  );
};

export default NewsPage;
