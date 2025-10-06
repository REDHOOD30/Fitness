import React from 'react';
import Image from "next/image";

const Advice:React.FC = () => {
    return (
        <section className="px-[16px] sm:h-[78px] sm:px-0">
            <article className="flex w-full sm:w-[499px] rounded-[20px] h-[76px] border-none border-[2px] bg-[#2D3233] mt-[12px] sm:mt-[20px]">
                <div>
                    <Image src="/img/alert.svg" alt="Alert" width={26} height={24} className="w-[22.15px] h-[24px] ml-[12px] mt-[14px] sm:ml-[20px] sm:mt-[18px] sm:w-[26px] sm:h-[24px]"/>
                </div>
                <div className="w-full max-w-[427px] pl-[6px] ms:pl-[8px] py-[14px] sm:py-[18px] pr-[35.85px] ms:pr-[20px]">
                    <p className="font-montserrat font-normal text-12s sm:text-16s text-left text-white">
                        Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
                    </p>
                </div>
            </article>
        </section>
    );
};

export default Advice;