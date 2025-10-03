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
        <>
            {bestTicket && (
                <div className="flex bg-[#313637] w-[748px] h-[198px] rounded-[34px] border-[#FDB056] border-[2px]">
                        <div className={`flex bg-[#FD5656] w-[66px] h-[39px] rounded-b-[8px] pt-[5px] pl-[8px] ml-[50px] ${showDiscount ? "" : "invisible"}`}>
                            <span className="flex justify-center font-gilroy font-medium h-[29px] w-[50px] text-white text-22s">
                                    -{getPercent(bestTicket.price, bestTicket.full_price)}%
                            </span>
                        </div>
                    <div className="flex w-[546px] h-[126px] mt-[34px] ml-[6px]">
                        <div className="flex flex-col items-center justify-center w-[178px] h-[126px] gap-4">
                            <span className="flex justify-center items-center w-[128px] h-[31px] font-montserrat font-medium text-white text-26s">{bestTicket.period}</span>
                            <div className="w-[178px] h-[79px]">
                                 <span className={`flex justify-center items-center w-[178px] h-[50px] font-montserrat font-semibold text-[#FDB056] ${showDiscount ? "text-50s" : "text-49s"}`}>
                                    {showDiscount ? bestTicket.price : bestTicket.full_price} ₽
                                 </span>
                                {showDiscount && (
                                    <span className="w-[100px] h-[50px] font-montserrat font-normal text-24s1 ml-[78px] text-[#919191] line-through">
                                        {bestTicket.full_price} ₽
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="w-[382px] h-[62px] mt-[32px] ml-[40px]">
                            <span className="py-2.5 w-[328px] h-[42px] font-montserrat font-normal text-16s text-white">
                                {bestTicket.text}
                            </span>
                        </div>
                    </div>
                    <span className="w-[46px] h-[29px] text-22s text-[#FDB056] ml-[14px] mt-[10px]">
                        хит!
                    </span>
                </div>
            )}
        </>
    );
};

export default BestTicket;

// className={`w-[46px] h-[29px] text-22s text-[#FDB056] ml-[14px] mt-[10px] ${showDiscount ? "" : "invisible"}`}