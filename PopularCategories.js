import "./PopularCategories.css";
import CategoryCard from "./CategoryCard";

function PopularCategories() {
  return (
    <section className="popular">
      <div className="container">
        <h2>Popular Categories</h2>

        <CategoryCard />

      </div>
    </section>
  );
}

export default PopularCategories;