import axios from "axios";
import React, { useEffect, useState } from "react";
import HorSlider from "./HorSlider";

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`
        );
        if (isMounted) {
          setProducts(res.data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(`Error while fetching products: ${err.message}`);
          setError(err);
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  // console.log( `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`,{products});
           const data = [
    { _id: 1, discount:10,img: "/GenInfo/adidas.jpg", title: "Adidas", to: "/search/adidas" },
    { _id: 2, discount:10,img: "/GenInfo/nike.png", title: "Nike", to: "/search/nike" },
    { _id: 3, discount:10,img: "/GenInfo/skechers.jpg", title: "Skechers", to: "/search/skechers" },
    { _id: 4, discount:10,img: "/GenInfo/puma.jpg", title: "Puma", to: "/search/puma" },
    { _id: 1, discount:10,img: "/GenInfo/adidas.jpg", title: "Adidas", to: "/search/adidas" },
    { _id: 2, discount:10,img: "/GenInfo/nike.png", title: "Nike", to: "/search/nike" },
    { _id: 3, discount:10,img: "/GenInfo/skechers.jpg", title: "Skechers", to: "/search/skechers" },
    { _id: 4, discount:10,img: "/GenInfo/puma.jpg", title: "Puma", to: "/search/puma" },
  ];

  return (
    <>
      <div className="mt-10 mb-2 text-2xl">{title}</div>
      <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
        {loading && <p>Loading...</p>}
        {error && <p>Error while fetching: {error.message}</p>}

        <div className="flex flex-nowrap space-x-4">
          {/* Ensure products is always an array */}
          {(Array.isArray(products).length>0 ? products : [...data]).map((elem) => (
            <HorSlider
              product={elem}
              key={elem._id || elem.id} // fallback if _id is missing
              className="inline-block"
              home={true}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopBy;
