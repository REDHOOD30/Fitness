import React from 'react';

const Advice = () => {
    return (
        <div className="flex w-[499px] h-[78px] rounded-[20px] border-none border-[2px] bg-[#2D3233] mt-[20px]">
            <img src="/alert.svg" alt="Alert" className="w-[26px] h-[24px] mt-[18px] ml-[20px]"/>
            <span className="w-[427px] h-[42px] font-montserrat font-normal text-16s text-white mt-[18px] ml-[8px]">
                Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
            </span>
        </div>
    );
};

export default Advice;