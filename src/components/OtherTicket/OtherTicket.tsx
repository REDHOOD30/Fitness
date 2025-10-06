import React from 'react';
import {Ticket} from "@/redux/types";
import {useGetTicketQuery} from "@/redux/api";

interface OtherTicketProps {
    showDiscount: boolean;
}

const OtherTicket: React.FC<OtherTicketProps> = ({ showDiscount })=> {

    const { data: tickets } = useGetTicketQuery();

    const otherTickets = tickets?.filter((t: Ticket) => !t.is_best) || [];

    const getPercent = (price: number, fullPrice: number) => {
        return Math.ceil(((fullPrice - price) / fullPrice) * 100);
    };

    return (
        <main className="px-[16px] sm:px-0" >
            {otherTickets.length > 0 && (
                <section className="flex flex-col pt-[8px] sm:pt-[14px] gap-[8px] sm:flex-row sm:gap-3.5">
                    {[...otherTickets].reverse().map((ticket: Ticket) => (
                        <section key={ticket.id}
                                 className="flex sm:flex-col relative bg-[#313637] w-full max-w-[343px] h-[131px] sm:w-[240px] sm:h-[335px] rounded-[40px] border-[#484D4E] border-[2px] items-center sm:justify-items-start]">
                            <div className="absolute sm:left-[51px] left-[217px] top-0 sm:top-[1px]">
                                <div className={`flex bg-[#FD5656] w-[50px] sm:w-[66px] h-[30px] sm:h-[39px] rounded-b-[8px] py-[3px] px-[6px] sm:py-[5px] sm:px-[8px] transform transition-all duration-500 ease-in-out origin-top ${showDiscount ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}>
                                    <p className="flex justify-center items-center font-gilroy font-medium text-white text-[16px] sm:text-22s">
                                        -{getPercent(ticket.price, ticket.full_price)}%
                                    </p>
                                </div>
                            </div>
                            <section className="flex sm:flex-col w-full py-[20px] pl-[30px] sm:pt-[70px] sm:pb-[23px]">
                                <div
                                    className="flex flex-col sm:justify-center w-full max-w-[168px] sm:h-[140px] sm:gap-[30px] sm:py-[18px]">
                                    <h3 className="flex sm:justify-center font-montserrat font-medium text-white text-18s1 sm:text-26s">
                                        {ticket.period}
                                    </h3>
                                    <div
                                        className="flex flex-col pt-[16px] pr-[20px] sm:pt-0 sm:pr-0">
                                        <p className="font-montserrat font-semibold text-white text-34s sm:text-50s">
                                            {showDiscount ? ticket.price : ticket.full_price} ₽
                                        </p>
                                        {showDiscount && (
                                            <p className="font-montserrat font-normal text-[#919191] text-16s2 text-right sm:text-24s1 line-through">
                                                {ticket.full_price} ₽
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </section>
                            <div
                                className="w-full max-w-[204px] sm:h-[62px] py-[17.5px] pl-[50px] sm:py-[0px] sm:px-[18px]">
                                <p className="font-montserrat font-normal text-14s1 sm:text-16s text-white text-left leading-[18px] sm:leading-[20px]">
                                    {ticket.text}
                                </p>
                            </div>
                        </section>
                    ))}
                </section>
            )}
        </main>
    );
};

export default OtherTicket;