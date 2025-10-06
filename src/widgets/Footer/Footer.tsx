import React from 'react';

const Footer = () => {
    return (
        <section className="px-[16px] pt-[24px] pb-[30px] sm:pl-[352px] sm:px-[0px]">
            <article className="w-full max-w-[1216px] sm:h-[231px] rounded-[30px] border-[#484D4E] border-[1px]">
                <div className="pt-[12px] pl-[12px] pr-[37px] sm:pt-[20px] sm:pl-[20px] sm:pr-0">
                    <div
                        className="flex justify-center items-center w-full max-w-[461px] h-[68px] rounded-[30px] border-[#81FE95] border-[1px] bg-[#2D3233]">
                        <p className="font-montserrat font-medium text-[#81FE95] text-18s1 sm:text-28s">
                            гарантия возврата 30 дней
                        </p>
                    </div>
                </div>
                <div className="flex w-full max-w-[1176px] sm:h-[93px] pt-[10px] px-[12px] pb-[12px] sm:pt-[30px] sm:pl-[20px] sm:px-[0px] sm:pb-[0px]">
                    <p className="font-montserrat font-normal text-[#DCDCDC] text-14s1 sm:text-24s">
                        Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели!
                        Мы
                        даже готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не
                        получишь
                        видимых результатов.
                    </p>
                </div>
            </article>
        </section>
    );
};

export default Footer;