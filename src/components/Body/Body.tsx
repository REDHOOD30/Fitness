import React from 'react';
import BestTicket from "@/components/BestTicket/BestTicket";
import OtherTicket from "@/components/OtherTicket/OtherTicket";
import Advice from "@/components/Advice/Advice";
import Approval from "@/components/Approval/Approval";
import TextChoice from "@/components/TextChoice/TextChoice";

interface BodyProps {
    showDiscount: boolean;
}

const Body: React.FC<BodyProps> = ({ showDiscount })=> {
    return (
        <div className="flex flex-col">
            <TextChoice/>
            <div className="flex ml-[352px] mt-[110px] w-[1216px] h-[867px]">
                <img src="/body.svg" alt="Body" className="w-[380px] h-[767px] mt-[52px]"/>
                <div className="ml-[87.27px] w-[748px] h-[867px]">
                    <BestTicket showDiscount={showDiscount}/>
                    <OtherTicket showDiscount={showDiscount}/>
                    <Advice/>
                    <Approval/>
                    <span className="w-[748px] h-[68px] font-montserrat font-normal text-[#9B9B9B] text-14s mt-[14px]">
                    Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.
                </span>
                </div>
            </div>
        </div>
    );
};

export default Body;