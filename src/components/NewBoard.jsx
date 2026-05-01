import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;

    fetch(url)
      .then(res => res.json())
      .then(data => setArticles(data.articles ? data.articles.slice(0, 12) : []))
      .catch(err => console.error(err));
  }, [category]);

  return (
    <div className="container mt-3">
      <h2 className="text-center">
        {category.charAt(0).toUpperCase() + category.slice(1)} <span className="badge bg-danger">News</span>
      </h2>

      <div className="row g-4">
        {articles.map((article, index) => (
          <div className="col-md-4" key={index}>
            <NewsItem
              title={article.title}
              description={article.description}
              url={article.url}
              urlToImage={article.urlToImage}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewBoard;