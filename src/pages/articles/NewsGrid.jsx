import React from "react";
import ArticleCard from "./ArticleCard";

const NewsGrid = ({ articles }) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <ArticleCard
          key={index}
          image={article.image}
          title={article.title}
          description={article.description}
          date={article.date}
        />
      ))}
    </div>
  );
};

export default NewsGrid;
