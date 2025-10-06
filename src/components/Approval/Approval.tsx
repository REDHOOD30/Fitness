import React, {useState} from 'react';
import Image from "next/image";

const Approval = () => {

    const [checked, setChecked] = useState(false);
    const [error, setError] = useState(false);

    const handleBuy = () => {
        if (!checked) {
            setError(true);
        }
    };


    return (
        <section className="px-[16px] sm:h-[36px] sm:px-0">
            <div className="flex w-full sm:w-[649px] pt-[24px] sm:pt-[48px]">
                <label className="relative flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                            setChecked(!checked);
                            if (!checked) {
                                setError(false);
                            }
                        }}
                        className={`appearance-none w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] my-0.5 rounded-[4px] border-[1px] ${error ? 'border-red-500' : 'border-[#606566]'}`}/>
                    {checked && (<Image src="/img/vector.svg" height={14} width={20} alt="Vector" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"/>)}
                </label>
                <div className="w-full max-w-[605px] pb-[2px] sm:py-0.5 pl-[12px] sm:pl-[12px]">
                    <p className="font-montserrat font-normal text-12s1 sm:text-16s1 text-[#CDCDCD]">
                    Я согласен с <a href="#" className="underline"> офертой рекуррентных платежей</a> и <a href="#" className="underline">Политикой конфиденциальности</a>
                </p>
                </div>
            </div>
            <button onClick={handleBuy} className="flex justify-center items-center w-full max-w-[352px] h-[63px] sm:h-[66px] rounded-[20px] mt-[20px] sm:mt-[16px] cursor-pointer bg-[#FDB056] transition animate-pulse">
                <p className="flex font-montserrat font-bold text-[#191E1F] text-18s sm:text-20s">
                Купить
                </p>
            </button>
        </section>
    );
};

export default Approval;