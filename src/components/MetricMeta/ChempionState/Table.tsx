"use client";

import { championStats, rank } from "@/rateChampions";
import { ChampionStats } from "@/types";
import Image from "next/image"
import { use, useEffect, useState } from "react";

export function ChampionsTable () {
    const [chempionsList, setChempionsList] = useState<ChampionStats[]>(() => [...championStats].sort((a, b) => b.winRate - a.winRate))
    
        function filterByChampions(typeFilter: string) {
            const fields: Record<string, keyof ChampionStats> = {
                'TIER': 'tier',
                'WIN RATE': 'winRate',
                'PICK RATE': 'pickRate',
                'BAN RATE': 'banRate',
                'MATCHES': 'matches',
                'CHANGE': 'change',
                'ЧЕМПІОН': 'championId',
            };
    
            const field = fields[typeFilter];
    
            if (!field) {
                setChempionsList(championStats);
                return;
            }
    
            const sortedList = [...championStats].sort((a, b) => {
                const first = a[field];
                const second = b[field];
    
                return typeof first === 'string' && typeof second === 'string'
                    ? first.localeCompare(second)
                    : Number(second) - Number(first);
            });
    
            setChempionsList(sortedList);
        }

    return(
        <div className="max-w-[956px] mt-[32px]  rounded-[18px] border-[1px] border-dark-teal overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className='table-fixed w-full'>
                    <thead>
                        <tr className='bg-[#111E29] h-[42px]' >
                            {['#', 'ЧЕМПІОН', 'TIER', 'WIN RATE', 'PICK RATE', 'BAN RATE', 'MATCHES', 'CHANGE'].map((keyName) => (
                                <th key={keyName} className='w-[90px] px-[8px] font-robot text-[8px] font-normal text-[#64787D] text-right 
                                    [&:nth-child(1)]:w-[28px] [&:nth-child(1)]:text-left [&:nth-child(1)]:pl-[16px]
                                    [&:nth-child(2)]:w-[182px] [&:nth-child(2)]:text-left 
                                    [&:nth-child(3)]:text-left 
                                    [&:last-child]:text-left [&:last-child]:w-[192px]'
                                    onClick={() => filterByChampions(keyName)}
                                    >
                                    {keyName}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {chempionsList.slice(0,6).map((champion, i) =>(
                            <tr key={`${champion.championId}-${champion.role}`} className='h-[72px] items-center border-b-[1px] border-[#1B3440]'> 
                                    <td className='font-robot pl-[16px] text-[12px] font-bold text-[#64787D]'>
                                        {i}
                                    </td>
                                    <td className='px-[8px]'>
                                        <div className='flex items-center gap-[16px]'>
                                            <Image
                                                src='/Champion-Portrait.svg'
                                                alt='Champion-Portrait'
                                                width={42}
                                                height={42}
                                                style={{ width: "42px", height: "42px" }}
                                            />
                                            <div className='flex flex-col'>
                                                <span className='font-robot font-normal text-[14px] text-white'>{champion.championId}</span>
                                                <span className='font-inter font-normal text-[10px] text-[#64787D]'>{champion.role}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='px-[8px] text-center'>
                                        <div
                                            className='w-[32px] h-[32px]'
                                            style={{ color: rank.find((item) => 
                                            item.tier === champion.tier)?.color
                                        }}>{champion.tier}</div>
                                    </td>
                                    <td className='px-[8px] text-right'>
                                        <div className='w-[39px] ml-auto flex flex-col'>
                                            <span className='font-robot font-normal text-[12px] text-green'>{champion.winRate} %</span>
                                            <span className='font-robot font-normal text-[8px] text-[#64787D]'>WIN RATE</span>
                                        </div>
                                    </td>
                                    <td className='px-[8px] text-right'>
                                        <div className='w-[39px] ml-auto flex flex-col'>
                                            <span className='font-robot font-normal text-[12px] text-blue'>{champion.pickRate} %</span>
                                            <span className='font-robot font-normal text-[8px] text-[#64787D]'>PICK RATE</span>
                                        </div>
                                    </td>
                                    <td className='px-[8px] text-right'>
                                        <div className='w-[39px] ml-auto flex flex-col'>
                                            <span className='font-robot font-normal text-[12px] text-red'>{champion.banRate} %</span>
                                            <span className='font-robot font-normal text-[8px] text-[#64787D]'>BAN RATE</span>
                                        </div>
                                    </td>
                                    <td className='px-[8px] text-right'>
                                        <div className='w-[39px] ml-auto flex flex-col'>
                                            <span className='font-robot font-normal text-[12px] text-white'>{champion.matches}</span>
                                            <span className='font-robot font-normal text-[8px] text-[#64787D]'>MATCHES</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className='flex justify-between items-center pl-[8px] pr-[16px]'>                                         
                                            <span className='font-robot font-normal text-[12px]' style={{ color: champion.change?.toString().startsWith('-') ? '#FF6B75' : '#35E0CF' }}>
                                                {champion.change?.toString().split("")[0] === '-' ? champion.change : '+' + champion.change}
                                            </span>
                                            <Image
                                                src='/Vector.svg'
                                                alt='Vector'
                                                width={10}
                                                height={10}
                                                style={{ width: "10px", height: "10px" }}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
            </div>
        </div>
    )
}