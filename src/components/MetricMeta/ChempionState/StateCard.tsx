import Image from "next/image"
import { metrics } from '../mock';

export function StateCard () {
    return(
         <div className="w-[300px] mt-[32px] rounded-[18px] border-[1px] border-dark-teal p-[24px]">
            <div className='flex justify-between items-center'>
                <span className='font-inter font-normal text-[14px] text-white'>Meta Pulse</span>
                <div className=' rounded-[4px] border-[1px] border-blue bg-[#14312F] py-[5px] px-[8px] font-robot font-bold text-[10px] text-blue'>
                    7 DAYS
                 </div>
            </div>
            <div className="space-y-4 mt-[24px]">
                {metrics.map((metric) => (
                    <div key={metric.label} className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                            {metric.label}
                        </span>
                        <span
                            className="font-semibold"
                            style={{ color: metric.color }}
                        >
                            {metric.value}
                        </span>
                        </div>
                        <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#172630]">
                        <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                            width: `${Math.min(100, Math.max(0, metric.value))}%`,
                            backgroundColor: metric.color,
                            }}
                        />
                        </div>
                    </div>
                ))}
            </div>
            <div className='min-w-[200px] p-[16px] rounded-[8px] border-1 border-[#DAB867] bg-[#352D1D] mt-[24px]'>
                <div className='flex gap-[7px]'>
                    <Image
                        src='./lightbulb.svg'
                        alt='lightbulb'
                        width={14}
                        height={14}
                        style={{ width: "14px", height: "14px" }}
                    />
                    <span className='font-inter font-bold text-[9px] text-[#DAB867]'>СКАУТ-НОТАТКА</span>
                </div>
                <span className='font-inter font-normal text-[12px] text-[#9CB0B3]'>Early drake control корелює з перемогою у 68% матчів цього патчу.</span>
            </div>
        </div>
    )
}