import Image from "next/image"
import Link from "next/link"
import { footUrl } from "../Navigation/mock"

export function FooterBar () {
    return(
        <div className="flex justify-between items-center py-[46px]">
                <div className="flex flex-col gap-[12px] max-w-[360px]">                            
                    <Link href="/" className="flex items-center gap-[12px]">
                        <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] border-2 border-blue gap-[12px]">                            
                            <Image
                                src="/logo.svg"
                                alt="RiftScope"
                                width={21}
                                height={21}
                                style={{ width: "21px", height: "21px" }}
                            />
                        </div>
                        <div className="flex">
                            <span className="text-body text-[20px] text-white">
                                Rift
                            </span>
                            <span className="text-body text-[20px] text-blue">
                                Scope
                            </span>
                        </div>
                    </Link>
                    <span className="font-inter font-normal text-[10px] text-grey">Незалежна аналітична платформа для League of Legends. Не пов’язана з Riot Games.</span>
                </div>
                <div className="flex justify-between gap-[42px]">
                    {
                        footUrl.map((item, i) => (
                            <Link key={i} href={item.url} className="flex flex-col">
                                <span className="font-robot font-normal text-[8px] text-blue">{item.label}</span>
                                <span className="font-inter font-normal text-[10px] text-[#9CB0B3]">{item.text}</span>
                            </Link>
                        ))
                    }
                </div>
                <div className="flex items-center gap-[8px]"> 
                    <span className="inline-block h-[6px] w-[6px] rounded-full bg-green" />
                    <span className="font-roboto text-[8px] font-bold text-grey">
                        ALL SYSTEMS OPERATIONAL
                    </span>
                </div>
            </div>
    )
}