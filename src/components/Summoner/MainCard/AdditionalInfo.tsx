
type Props = {
    mainChempion: string
    lengthMathces: number
}

export function AdditionalInfo({mainChempion, lengthMathces}: Props) {

    return(
        <div className="mt-auto flex flex-col gap-[13px]">
            <div className="ml-[110px] flex flex-col gap-[2px]">
                { mainChempion && <span className="font-inter font-semibold text-[25px] text-white">{mainChempion}</span> }
                { lengthMathces && <span className="font-inter font-normal text-[12px] text-grey">{lengthMathces} матчів у сезоні</span>}
            </div>
            <span className="font-inter font-normal text-[11px] text-grey">Обкладинка за найчастішим вибором</span>
        </div>
    )
}