import React from "react";

import ReciepeSlider from "./ReciepeSlider";
import TrendingReciepe from "./TrendingReciepe";
import CategorySelection from "./CategorySelection";

import { API_URL } from "./Usefetch";

const HomeView = ({filterByCategory}) => {
  return (
    <>
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ReciepeSlider
          title="Staff Curated Picks"
          fetchUrl={`${API_URL}search.php?f=c`}
        />

        <TrendingReciepe
          title="Quick & Easy Meals"
          fetchUrl={`${API_URL}filter.php?a=Canadian`}
        />

        <CategorySelection filterByCategory={filterByCategory} />
      </main>
    </>
  );
};

export default HomeView;
