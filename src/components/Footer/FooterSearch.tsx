import Image from "next/image"

export function FooterSearch () {
    return(
        <div
            className="flex flex-col items-center justify-between py-[63px] gap-[24px] rounded-[12px] border border-[#245363] w-full h-[360px] bg-cover bg-center"
            style={{
                backgroundImage: `
                url('/CTA-overlay.svg'),
                url('/bg-footer.svg')   
                `,
            }}
        >
            <div className="flex items-center gap-[8px]"> 
                <span className="inline-block h-[6px] w-[6px] rounded-full bg-blue" />
                <span className="font-roboto text-[10px] font-bold text-blue">
                    ТВОЯ НАСТУПНА ПЕРЕМОГА ПОЧИНАЄТЬСЯ ТУТ
                </span>
            </div>
            <span className="font-inter font-normal text-[40px] text-white">Перетвори матчі на перевагу</span>
            <span className="font-inter font-normal text-[14px] text-grey">Введи Riot ID — і отримай персональний tactical brief за кілька секунд. Без реєстрації.</span>    
            <form className="mt-[24px] flex justify-between h-[60px] w-full max-w-[650px] items-center gap-[12px] rounded-[12px] border  border border-dark-teal pr-[8px] pl-[18px]">
                <Image
                    src="/Search.svg"
                    alt="IconSearch"
                    width={19}
                    height={19}
                />
                <div className="flex min-w-0 flex-1 flex-col">
                    <input
                        type="text"
                        placeholder="Riot ID + тег"
                        className="w-full min-w-0 bg-transparent font-roboto text-[12px] text-white outline-none placeholder:text-[#687983]"
                    />
                </div>
                <select
                    defaultValue="EUW"
                    className="cursor-pointer appearance-none bg-transparent font-roboto text-[12px] font-bold text-[#e6b94d] outline-none"
                >
                    <option value="EUW">EUW</option>
                    <option value="EUNE">EUNE</option>
                    <option value="NA">NA</option>
                    <option value="KR">KR</option>
                </select>
                <button type="submit" className=" flex justify-center h-[44px] shrink-0 items-center gap-[10px] rounded-[13px] bg-blue px-[17px] text-[13px] font-bold text-[#060B10]">
                    <span>Знайти гравця</span>
                    <Image
                        src="/Arrow-Right.svg"
                        alt="ArrowButton"
                        width={15}
                        height={15}
                    />
                </button>
            </form>
        </div>
    )
}