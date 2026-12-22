import Link from "next/link";
interface Category {
  id: number;
  name: string;
  image_url: string;  
}

export default function Categories({ categories }: { categories: Category[] } ) {


  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">تسوق حسب الفئة</h2>
        <p className="section-subtitle" data-aos="fade-up">اختر الفئة المفضلة لديك وابدأ التسوق</p>

        <div className="categories-wrapper">
          {categories.map((cat, index) => (
            <Link 
              key={cat.id} 
              href={`/User/shop?category=${cat.id}`} 
              className="category-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img src={cat.image_url} alt={cat.name} />
              <div className="category-content">
                <h3>{cat.name}</h3>
                <span>اكتشف المزيد &larr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}