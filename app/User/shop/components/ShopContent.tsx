"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import axios from "axios";
import { checkLogin } from "@/services/authService";
import { Inter } from "next/font/google";
import UserHeader from "../../components/UserHeader";
import ProductCard from "./ProductCard";
import { useSearchParams } from "next/navigation";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

interface Category {
  id: number;
  name: string;
}

export default function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "";
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // الفلاتر
  const [search, setSearch] = useState(""); // النص اللي بالـ input
  const [name, setName] = useState(""); // البحث اللي انبعت فعلياً للباك إند
  const [categoryId, setCategoryId] = useState(categoryParam);
  const [sort, setSort] = useState("latest");
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);

  // هل المستخدم مسجل دخول؟ (نفس فكرة صفحة اللاندينج)
  useEffect(() => {
    checkLogin().
    then(setIsLoggedIn);
  }, []);

  // جلب المنتجات (كل ما يتغير فلتر أو صفحة)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/shop`, {
          params: {
            name: name || undefined,
            category_id: categoryId || undefined,
            sort,
            tab,
            page,
          },
        });
        setProducts(res.data.data.products || []);
        setCategories(res.data.data.categories || []);
        setLastPage(res.data.data.pagination?.last_page || 1);
        setTotal(res.data.data.pagination?.total ?? (res.data.data.products || []).length);
        setError("");
      } catch (error: any) {
        console.error("خطأ في جلب المنتجات", error);
        setError(error.response?.data?.message || "تعذر جلب المنتجات");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [name, categoryId, sort, tab, page]);

  

  // التبويبات (كل المنتجات / الأكثر مبيعاً / موصى به)
  const handleTab = (value: string) => {
    if (value === tab) return;
    setLoading(true);
    setTab(value);
    setPage(1);
  };

  // البحث (لما يضغط Enter أو زر تصفية أو يطلع من الحقل)
  const handleSearch = (e?: FormEvent) => {
    e?.preventDefault();
    const value = search.trim();
    if (value === name) return;
    setLoading(true);
    setName(value);
    setPage(1);
  };

  const handleCategory = (value: string) => {
    setLoading(true);
    setCategoryId(value);
    setPage(1);
  };

  const handleSort = (value: string) => {
    setLoading(true);
    setSort(value);
    setPage(1);
  };

  // إعادة تعيين كل الفلاتر
  const hasFilters = name !== "" || categoryId !== "" || sort !== "latest" || tab !== "all";
  const handleReset = () => {
    setSearch("");
    if (!hasFilters && page === 1) return;
    setLoading(true);
    setName("");
    setCategoryId("");
    setSort("latest");
    setTab("all");
    setPage(1);
  };

  // تغيير الصفحة
  const handlePage = (value: number) => {
    if (value < 1 || value > lastPage || value === page) return;
    setLoading(true);
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`uf-shop ${inter.className}`}>
      {/* ========== HEADER ========== */}
      <UserHeader isLoggedIn={isLoggedIn} active="shop" />

      {/* ========== SHOP HERO ========== */}
      <section className="shop-hero">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <span>المتجر</span>
          </nav>
          <h1 className="shop-title">
            تسوق <span className="text-gradient">تشكيلتنا</span>
          </h1>
          <p className="shop-subtitle">اكتشف أحدث الملابس والأحذية والإكسسوارات بأفضل الأسعار</p>
        </div>
      </section>

      {/* ========== TABS ========== */}
      <section className="shop-tabs-section">
        <div className="container">
          <div className="shop-tabs">
            <button
              className={`shop-tab ${tab === "all" ? "active" : ""}`}
              onClick={() => handleTab("all")}
            >
              <i className="fas fa-th-large"></i> كل المنتجات
            </button>
            <button
              className={`shop-tab ${tab === "bestsellers" ? "active" : ""}`}
              onClick={() => handleTab("bestsellers")}
            >
              <i className="fas fa-fire"></i> الأكثر مبيعاً
            </button>
            <button
              className={`shop-tab ${tab === "featured" ? "active" : ""}`}
              onClick={() => handleTab("featured")}
            >
              <i className="fas fa-star"></i> موصى به
            </button>
          </div>
        </div>
      </section>

      {/* ========== FILTERS ========== */}
      <section className="shop-filters">
        <div className="container">
          <form onSubmit={handleSearch} className="filters-bar">
            <div className="filter-search">
              <i className="fas fa-search"></i>
              <input
                type="text"
                value={search}
                placeholder="ابحث عن منتج..."
                onChange={(e) => setSearch(e.target.value)}
                onBlur={() => handleSearch()}
              />
            </div>

            <select
              className="filter-select"
              value={categoryId}
              onChange={(e) => handleCategory(e.target.value)}
            >
              <option value="">كل التصنيفات</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <select
              className="filter-select"
              value={sort}
              onChange={(e) => handleSort(e.target.value)}
            >
              <option value="latest">الأحدث</option>
              <option value="asc">السعر: من الأقل للأعلى</option>
              <option value="desc">السعر: من الأعلى للأقل</option>
            </select>

            <button type="submit" className="btn-primary filter-submit">
              <i className="fas fa-filter"></i> تصفية
            </button>

            {(hasFilters || search !== "") && (
              <button type="button" className="filter-reset" onClick={handleReset}>
                <i className="fas fa-times"></i> إعادة تعيين
              </button>
            )}
          </form>
        </div>
      </section>

      {/* ========== PRODUCTS ========== */}
      <section className="products shop-products">
        <div className="container">
          {loading ? (
            <div className="shop-loading">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : error ? (
            <div className="shop-empty">
              <i className="fas fa-exclamation-circle"></i>
              <h3>حدث خطأ</h3>
              <p>{error}</p>
            </div>
          ) : products.length > 0 ? (
            <>
              <p className="shop-results-count">{total} منتج متوفر</p>

              <div className="products-grid">
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              {/* الصفحات (بتظهر بس إذا في أكثر من صفحة) */}
              {lastPage > 1 && (
                <div className="pagination-wrapper">
                  <button onClick={() => handlePage(page - 1)} disabled={page === 1}>
                    <i className="fas fa-chevron-right"></i>
                  </button>
                  {Array.from({ length: lastPage }, (_, i) => i + 1).map((number) => (
                    <button
                      key={number}
                      className={number === page ? "active" : ""}
                      onClick={() => handlePage(number)}
                    >
                      {number}
                    </button>
                  ))}
                  <button onClick={() => handlePage(page + 1)} disabled={page === lastPage}>
                    <i className="fas fa-chevron-left"></i>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="shop-empty">
              <i className="fas fa-box-open"></i>
              <h3>لا توجد منتجات مطابقة</h3>
              <p>جرّب تعديل كلمة البحث أو إزالة الفلاتر</p>
              <button className="btn-primary" onClick={handleReset}>
                <i className="fas fa-arrow-rotate-right"></i> عرض كل المنتجات
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-socials">
            <a href="#">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
          <p>© 2026 UrbanFit. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
