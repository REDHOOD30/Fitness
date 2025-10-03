import React from 'react';

const Footer = () => {
    return (
        <div className="w-[1216px] h-[231px] rounded-[30px] border-[#484D4E] border-[1px] mt-[66px] ml-[352px]">
            <div
                className="flex justify-center items-center w-[461px] h-[68px] rounded-[30px] border-[#81FE95] border-[1px] mt-[20px] ml-[20px] bg-[#2D3233]">
                <span className="font-montserrat font-medium text-[#81FE95] text-28s">
                    гарантия возврата 30 дней
                </span>
            </div>
            <span className="flex font-montserrat font-normal text-[#DCDCDC] text-24s mt-[30px] ml-[20px]">
                Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели! Мы даже готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.
            </span>
        </div>
    );
};

export default Footer;