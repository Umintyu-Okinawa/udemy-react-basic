"use client";
// POINT Server Actionsの使い方
import ArticleList from "../../components/articleList";
import ArticleForm from "./components/form";
import { useEffect, useState } from "react";

export default function Page() {
  const [articles, setArticles] = useState([]);

  const getArticles = async () => {
    const ENDPOINT = "/api/article";
    const result = await fetch(ENDPOINT).then((res) => res.json());
    setArticles(result);
  };

  useEffect(() => {
    getArticles();
  }, []);

  return (
    <>
      <h3>Server Actions</h3>
      <ArticleForm onSuccess={getArticles} />

      {articles.length === 0 ? (
        <div>データがありません。</div>
      ) : (
        <>
          <ArticleList basePath="/030_SG_fetch" list={articles} />
        </>
      )}
    </>
  );
}
