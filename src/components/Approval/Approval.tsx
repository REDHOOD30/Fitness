import React, {useState} from 'react';

const Approval = () => {

    const [checked, setChecked] = useState(false);
    const [error, setError] = useState(false);

    const handleBuy = () => {
        if (!checked) {
            setError(true);
        }
    };


    return (
        <>
            <div className="flex w-[649px] h-[36px] mt-[30px]">
                <span
                    onClick={() => {
                        setChecked(!checked);
                        if (!checked) {
                            setError(false);
                        }
                    }}
                    className={`flex w-[32px] h-[32px] my-0.5 rounded-[4px] border-[1px] cursor-pointer ${error ? 'border-red-500' : 'border-[#606566]'}`}>
                        {checked && (<img src="/vector.svg" alt="Vector" className="w-[20px] h-[14px] m-auto" />)}
                </span>
                <span className="w-[605px] h-[36px] font-montserrat font-normal text-16s1 text-[#CDCDCD] ml-[12px]">
                    Я согласен с <a href="#" className="underline"> офертой рекуррентных платежей</a> и <a href="#" className="underline">Политикой конфиденциальности</a>
                </span>
            </div>
            <div onClick={handleBuy} className="flex justify-center items-center w-[352px] h-[66px] rounded-[20px] mt-[16px] cursor-pointer bg-[#FDB056] transition animate-pulse">
                <span className="flex w-[78px] h-[26px] font-montserrat font-bold text-[#191E1F] text-20s">
                    Купить
                </span>
            </div>
        </>
    );
};

export default Approval;