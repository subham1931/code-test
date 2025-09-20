import React from "react";
import cardData from "../data/cardData";
import Card from "../components/Card";
import { IoIosArrowForward } from "react-icons/io";

const Home = () => {
  return (
    <main className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 py-6 ">
      <div className="lg:flex lg:gap-6 lg:flex-col">
        <section className="flex-1">
          <div>
            <h1 className="text-4xl font-bold flex items-center">
              Recents <IoIosArrowForward />
            </h1>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cardData.map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </div>
        </section>

        <section className="flex-1">
          <div>
            <h1 className="text-4xl font-bold flex items-center">
              My Library <IoIosArrowForward />
            </h1>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cardData.map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
