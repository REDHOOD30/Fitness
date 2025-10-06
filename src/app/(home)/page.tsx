"use client";

import React, {useEffect, useState} from "react";
import Body from "@/widgets/Body/Body";
import Footer from "@/widgets/Footer/Footer";
import Header from "@/widgets/Header/Header";

export default function HomePage() {

    const [timeLeft, setTimeLeft] = useState(120);

    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const showDiscount = timeLeft > 0;

  return (
      <main className="sm:flex flex-col">
          <Header timeLeft={timeLeft}/>
          <Body showDiscount={showDiscount}/>
          <Footer/>
      </main>
  );
}