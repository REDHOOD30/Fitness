"use client";
import React, {useEffect, useState} from "react";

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
        <div className="flex flex-col items-center justify-center bg-[#1D5B43] w-full h-[103px]">
            <div className="mt-2 mb-1 h-[31px]">
                <span className="font-montserrat font-semibold text-24s h-[31px] text-white">Успейте открыть пробную неделю</span>
            </div>
            <div className="flex items-center gap-2 h-[52px]">
                <img src="/Star.svg" alt="Star" className="w-[14px] h-[14px]"/>
                <span className={`flex items-center font-raleway font-bold h-[44px] text-40s ${isCritical ? "text-red-500 animate-pulse" : "text-white"}`}>{formatTime(timeLeft)}</span>
                <img src="/Star.svg" alt="Star" className="w-[14px] h-[14px]"/>
            </div>
        </div>
    );
};

export default Header;