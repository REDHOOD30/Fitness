import React, {useEffect, useState} from 'react';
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
        <>
            {otherTickets.length > 0 && (
                <div className="flex gap-3.5 mt-3.5">
                    {[...otherTickets].reverse().map((ticket: Ticket) => (
                        <div key={ticket.id} className="flex flex-col bg-[#313637] w-[240px] h-[335px] rounded-[40px] border-[#484D4E] border-[2px]">
                            <div className={`flex bg-[#FD5656] w-[66px] h-[39px] rounded-b-[8px] pt-[5px] pl-[8px] ml-[50px] ${showDiscount ? "" : "invisible"}`}>
                                <span className="flex justify-center font-gilroy font-medium h-[29px] w-[50px] text-white text-22s">
                                    -{getPercent(ticket.price, ticket.full_price)}%
                                </span>
                            </div>
                            <div className="w-[204px] h-[242px] ml-[18px] mt-[32px]">
                                <div className="flex flex-col w-[168px] h-[140px] ml-[18px]">
                                    <span className="flex justify-center items-center w-[123px] h-[31px] font-montserrat font-medium text-white text-26s ml-[22.5px]">
                                        {ticket.period}
                                    </span>
                                    <div className="w-[168px] h-[140px] mt-[30px]">
                                        <span className="flex justify-center items-center w-[168px] h-[50px] font-montserrat font-semibold text-white text-50s">
                                            {showDiscount ? ticket.price : ticket.full_price} ₽
                                        </span>
                                        {showDiscount && (
                                            <span className="w-[83px] h-[29px] font-montserrat font-normal text-24s1 ml-[85px] text-[#919191] line-through">
                                                {ticket.full_price} ₽
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="w-[204px] h-[62px] mt-[40px]">
                                    <span className="py-2.5 w-[328px] h-[42px] font-montserrat font-normal text-16s text-white">
                                        {ticket.text}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default OtherTicket;