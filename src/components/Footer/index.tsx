import Image from "next/image"
import { infoBord } from "../Navigation/mock"
import { FooterSearch } from "./FooterSearch"
import { FooterBar } from "./FooterBar"

export function Footer () {
    return(
        <div className="bg-[#081018] px-[80px] pt-[80px]">
            <div className="flex flex-col gap-[12px]">
                <span className="font-roboto text-[10px] font-bold leading-none text-blue leading-none uppercase">— Перевага RiftScope</span>
                <span className="font-inter text-[32px] font-normal text-white">Менше здогадок. Більше контролю.</span>
                <span className="font-inter text-[14px] font-bold  text-grey">Інструменти для гравців, які хочуть розуміти причини результату, а не просто дивитися на KDA..</span>
            </div>
            <div className="flex gap-[16px] my-[32px_64px]">
                {infoBord.map((item, i) => (
                    <div key={i} className="flex flex-col h-[176px] max-w-[416px] p-[24px] gap-[16px] rounded-[12px] border-1 border-[#1B3440] bg-[#0D1721]">
                        <Image
                            src={item.img}
                            alt={item.img}
                            width={36}
                            height={36}
                            style={{ width: "36px", height: "36px" }}
                        />
                        <span className="font-inter font-normal text-[16px] text-white">{item.label}</span>
                        <span className="font-intet font-normal text-[12px] text-grey">{item.text}</span>
                    </div>
                ))}
            </div>
            <FooterSearch />
            <FooterBar />
        </div>
    )
}