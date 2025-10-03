"use client";

import React, {useEffect, useState} from "react";
import Body from "@/components/Body/Body";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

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
      <>
          <Header timeLeft={timeLeft}/>
          <Body showDiscount={showDiscount}/>
          <Footer/>
      </>
  );
}

// <div>
//   <h1>Тарифы:</h1>
//   <ul>
//     {data?.map((ticket) => (
//         <li key={ticket.id}>
//           {ticket.text} — {ticket.price}₽
//         </li>
//     ))}
//   </ul>
// </div>
