import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("");
  // const baseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
  const [data, isLoading, error] = usecustomReactQuery(
    "/api/v1/products",
    search,
  );

  if (error) {
    return (
      <div>
        <h1>something went wrong: {error}</h1>
      </div>
    );
  }

  // if (isLoading) {
  //   return (
  //     <div className="size-full h-screen flex items-center justify-center">
  //       <svg className="size-[90px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
  //         <path
  //           fill="none"
  //           stroke="#FF156D"
  //           strokeWidth="15"
  //           strokeLinecap="round"
  //           strokeDasharray="300 385"
  //           strokeDashoffset="0"
  //           d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"
  //         >
  //           <animate
  //             attributeName="stroke-dashoffset"
  //             calcMode="spline"
  //             dur="2"
  //             values="685;-685"
  //             keySplines="0 0 1 1"
  //             repeatCount="indefinite"
  //           />
  //         </path>
  //       </svg>
  //     </div>
  //   );
  // }
  const loader = (
    <div>
      <svg
        className="size-[90px]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 300 150"
      >
        <path
          fill="none"
          stroke="#FF156D"
          strokeWidth="15"
          strokeLinecap="round"
          strokeDasharray="300 385"
          strokeDashoffset="0"
          d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"
        >
          <animate
            attributeName="stroke-dashoffset"
            calcMode="spline"
            dur="2"
            values="685;-685"
            keySplines="0 0 1 1"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );

  return (
    <>
      <h1 className="flex items-center justify-center">
        total data fetched are: {isLoading ? loader : data.length}
      </h1>

      <input
        className="border"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div className="bg-white rounded-2xl shadow-lg w-80 overflow-hidden hover:shadow-xl transition">
            {/* Image */}
            <img
              src={`${item.image}`}
              alt="Gaming Mouse"
              className="w-full h-52 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h2>

              <p className="text-sm text-gray-500 mt-1">{item.description}</p>

              {/* Brand + Category */}
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>{item.brand}</span>
                <span>{item.category}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center mt-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className="text-yellow-500">
                    {i < Math.floor(item.rating) ? "★" : "☆"}
                  </span>
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  {item.rating}
                </span>
              </div>

              {/* Price */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-lg font-bold text-green-600">
                  ₹{item.discountPrice}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ₹{item.price}
                </span>
              </div>

              {/* Stock */}
              <p className="text-xs text-gray-400 mt-1">
                {item.stock} in stock
              </p>

              {/* Button */}
              <button className="w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

const usecustomReactQuery = (urlpath, search) => {
  const [data, setdata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!search) {
      return;
    }
    console.log("search changed:", search);
    const controller = new AbortController();
    (async () => {
      try {
        setError(null);
        setIsLoading(true);
        const response = await axios.get(`${urlpath}?search=` + search, {
          signal: controller.signal,
        });
        console.log("response", response);
        setdata(response.data);
      } catch (error) {
        if (error.name === "CanceledError") {
          console.log("request cancelled");
          return;
        }
        setError(error.message);
        console.log("error here are the:", error.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [search, urlpath]);

  //return {data,isLoading,error} //we can return it as a object or array
  return [data, isLoading, error];
};
