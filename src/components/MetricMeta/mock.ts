export const Meta = [{
    character: 'Viego',
    position: 'Junkge',
    winRater: {
        state: '+',
        countWinrate: 2.8
        },
    statePatch: 'BUFF',
    src: './mock/mock-sword.svg',
    color: 'var(--color-green)'
    },
    {
    character: 'Ahri',
    position: 'Mid',
    winRater: {
        state: '+',
        countWinrate: 1.4
        },
    statePatch: 'TREND',
    src: './mock/mock-sparkles.svg',
    color: 'var(--color-blue)'  
},
{
    character: 'K`Sante',
    position: 'Top',
        winRater: {
        state: '-',
        countWinrate: 2.1
        },
    statePatch: 'NERF',
    src: './mock/mock-shield.svg',
    color: 'var(--color-red)'
}]

type Metric = {
  label: string;
  value: number;
  color: string;
};

export const metrics: Metric[] = [
  { label: "Jungle impact", value: 84, color: "#25D9C5" },
  { label: "ADC scaling", value: 71, color: "#E4B951" },
  { label: "Top agency", value: 58, color: "#60A5FA" },
  { label: "Support roam", value: 77, color: "#B18AFF" },
];

export const build_mock = [
    [
        './mock/diamond-build.svg',
        './mock/magicstick-build.svg',
        './mock/fire-build.svg',
        './mock/shield-build.svg',
        './mock/clock-build.svg',
        './mock/boots-build.svg',
    ],[
        './mock/sword-build.svg',
        './mock/bow-build.svg',
        './mock/shiled-1-build.svg',
        './mock/axe-build.svg',
        './mock/wind-build.svg',
        './mock/boots-build.svg',
    ],
    [
        './mock/bow-1-build.svg',
        './mock/lightning-build.svg',
        './mock/target-build.svg',
        './mock/sword-1-build.svg',
        './mock/wind-build.svg',
        './mock/boots-build.svg'
    ]
];