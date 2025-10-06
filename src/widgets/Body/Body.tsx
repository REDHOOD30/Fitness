import React from 'react';
import BestTicket from "@/components/BestTicket/BestTicket";
import OtherTicket from "@/components/OtherTicket/OtherTicket";
import Advice from "@/components/Advice/Advice";
import Approval from "@/components/Approval/Approval";
import TextChoice from "@/components/TextChoice/TextChoice";
import Image from "next/image";

interface BodyProps {
    showDiscount: boolean;
}

const Body: React.FC<BodyProps> = ({ showDiscount })=> {
    return (
        <main className="flex flex-col">
            <section className="w-full sm:ml-[352px] sm:mt-[50px] max-w-[1216px]">
                <div className="pt-[20px] pl-[16px] pr-[47px] sm:pt-[0px] sm:pl-[0px] sm:pr-[0px]">
                    <TextChoice/>
                </div>
                <article className="flex flex-col sm:flex-row items-center sm:items-start sm:pt-[110px] ">
                    <div className="flex justify-center pt-5 sm:pt-[52px]">
                        <Image
                            src="/img/body.svg"
                            width={380}
                            height={767}
                            alt="Body"
                            className="w-[124px] h-[250px] sm:w-[380px] sm:h-[767px]"
                        />
                    </div>
                    <div
                        className="w-full sm:ml-[87.27px] max-w-[748px] flex flex-col items-center sm:items-start">
                        <BestTicket showDiscount={showDiscount}/>
                        <OtherTicket showDiscount={showDiscount}/>
                        <Advice/>
                        <Approval/>
                        <div className="w-full max-w-[748px] pt-[20px] sm:mt-[142px] px-[16px] sm:pt-[0px] sm:px-[0px] ">
                            <p className="font-montserrat font-normal text-[#9B9B9B] text-10 sm:text-14s">
                                Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств
                                для получения пожизненного доступа к приложению. Пользователь соглашается, что данные
                                кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг
                                сервиса в случае желания пользователя.
                            </p>
                        </div>
                    </div>
                </article>
            </section>
        </main>
    );
};

export default Body;