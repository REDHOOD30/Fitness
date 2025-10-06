"use client";
import React from "react";
import Image from "next/image";

interface HeaderProps {
    timeLeft: number;
}

const Header: React.FC<HeaderProps> = ({ timeLeft }) => {

        const formatTime = (seconds: number) => {
            const minutes = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
        };

    const isCritical = timeLeft <= 30;

    return (
        <section className="bg-[#1D5B43] w-full h-[85px] sm:h-[103px] m-auto">
            <article className="flex flex-col items-center justify-center gap-1">
                <div className="h-[23px] sm:h-[31px] mt-[8px]">
                    <h1 className="font-montserrat font-semibold text-18s sm:text-24s text-white text-center">Успейте открыть пробную неделю</h1>
                </div>
                <div className="h-[42px] sm:h-[52px]">
                    <div className="flex items-center gap-2">
                        <Image src="/img/Star.svg" width={14} height={14} alt="Star"/>
                        <time
                            className={`flex items-center font-raleway font-bold h-[44px] text-32s sm:text-40s ${isCritical ? "text-red-500 animate-pulse" : "text-white"}`}>{formatTime(timeLeft)}</time>
                        <Image src="/img/Star.svg" width={14} height={14} alt="Star"/>
                    </div>
                </div>
            </article>
        </section>
    );
};

export default Header;