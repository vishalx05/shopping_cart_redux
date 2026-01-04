import React, { useEffect } from "react";
import { fetchDummyJson, fetchFakeProduct } from "../api/ecommerce";
import { useSelector, useDispatch } from "react-redux";
import {
  setError,
  setLoading,
  setResult,
  setLoadingFalse
} from "../redux/features/searchSlice";
import Card from "./Card";
import Loading from "./Loading";

const ResultGrid = () => {
  const { loading, error, result, activeTab } = useSelector(
    (state) => state.search
  );
  const dispatch = useDispatch();

  const fetchProduct = async () => {
    try {
      dispatch(setLoading());

      const [dummyProducts, fakeProducts] = await Promise.all([
        fetchDummyJson(),
        fetchFakeProduct(),
      ]);

      const normalizedDummy = dummyProducts.map((product) => ({
        id: `dummy-${product.id}`,
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        rating: product.rating,
        discount: product.discountPercentage,
        image: product.images[0],
      }));

      const normalizedFake = fakeProducts.map((product) => ({
        id: `fake-${product.id}`,
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        image: product.image,
        rating: product.rating?.rate,
        discount: 10,
      }));

      dispatch(setResult([...normalizedDummy, ...normalizedFake]));
    } catch (error) {
      dispatch(setError(error.message || "Something went wrong"));
    } finally {
      dispatch(setLoadingFalse()); // ✅ STOP loading
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [activeTab]);


  if (loading) return <Loading />;
  if (error) return <div>{error}</div>;

  return (
    <div>
      {result.length === 0 ? (
        <div className="text-center">NO Data Available</div>
      ) : (
        <div className="grid lg:grid-cols-4 gap-3 p-10">
          {result.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultGrid;
