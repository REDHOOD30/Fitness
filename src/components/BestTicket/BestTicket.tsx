import React from 'react';
import {Ticket} from "@/redux/types";
import {useGetTicketQuery} from "@/redux/api";

interface BestTicketProps {
    showDiscount: boolean;
}

const BestTicket: React.FC<BestTicketProps> = ({ showDiscount }) => {

    const { data: tickets } = useGetTicketQuery();

    const bestTicket = tickets?.find((t: Ticket) => t.is_best);

    const getPercent = (price: number, fullPrice: number) => {
        return Math.ceil(((fullPrice - price) / fullPrice) * 100);
    };

    return (
        <main className="px-[16px] sm:px-0">
            {bestTicket && (
                <section className="flex flex-col relative sm:static sm:flex-row bg-[#313637] w-full max-w-[748px] rounded-[34px] h-[131px] border-[2px] border-[#FDB056] sm:p-0 sm:h-[198px]">
                    <div className="pl-[233px] sm:pl-0">
                        <div className={`flex bg-[#FD5656] w-[50px] sm:w-[66px] h-[30px] sm:h-[39px] rounded-b-[8px] py-[3px] px-[6px] sm:py-[5px] sm:px-[8px] sm:ml-[50px] transform transition-all duration-500 ease-in-out origin-top ${showDiscount ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}>
                            <p className="flex justify-center items-center font-gilroy font-medium text-white text-[16px] sm:text-22s">
                                -{getPercent(bestTicket.price, bestTicket.full_price)}%
                            </p>
                        </div>
                    </div>
                    <div className="flex pl-[30px] sm:pt-[30px] sm:pb-[34px] sm:pl-[6px] sm:flex-row ">
                        <div className="flex flex-col w-full max-w-[178px] gap-4 ">
                            <h3 className="flex font-montserrat font-medium text-white text-18s1 sm:text-26s sm:justify-center">{bestTicket.period}</h3>
                            <div className="flex flex-col sm:items-start">
                                <p className={`flex justify-center items-center font-montserrat font-semibold text-[#FDB056] ${showDiscount ? "text-34s sm:text-50s" : "text-31s sm:text-49s"}`}>
                                    {showDiscount ? bestTicket.price : bestTicket.full_price} ₽
                                 </p>
                                {showDiscount && (
                                    <p className="font-montserrat font-normal text-[#919191] text-16s2 sm:text-24s1 line-through text-right sm:ml-[78px]">
                                        {bestTicket.full_price} ₽
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="pl-[50px] sm:pl-[0px] sm:ml-[40px] sm:mt-[32px] sm:mb-[32px] sm:max-w-[328px] sm:flex sm:items-center sm:justify-center sm:h-[62px]">
                            <p className="font-montserrat font-normal text-14s1 sm:text-16s text-white text-left sm:h-[42px] ">
                                {bestTicket.text}
                            </p>
                        </div>
                    </div>
                    <aside className="absolute sm:static pl-[295px] sm:pl-[14px] sm:pt-[10px] sm:pr-[20px]">
                        <p className="text-center sm:text-left text-[#FDB056] text-[16px] sm:text-22s">хит!</p>
                    </aside>
                </section>
            )}
        </main>
    );
};

export default BestTicket;