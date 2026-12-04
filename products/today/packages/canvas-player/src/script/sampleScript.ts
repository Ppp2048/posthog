import type { Script } from './types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const monthly = (values: number[]): { label: string; value: number }[] =>
    values.map((value, index) => ({ label: MONTHS[index], value }))

const weekly = Array.from({ length: 48 }, (_, week) => {
    const start = new Date(Date.UTC(2026, 0, 1 + week * 7))
    const value = Math.round(
        42_000 + 9000 * Math.sin(week / 3.1) + 6000 * Math.sin(week * 1.7) + (week === 30 ? 21_000 : 0)
    )
    return { label: `${MONTHS[start.getUTCMonth()]} ${start.getUTCDate()}`, value }
})

/** An invented year for a made-up project, covering every landscape. Used by tests and previews. */
export const sampleScript: Script = {
    version: 1,
    year: 2026,
    intro: { text: "Hi, I'm Max! Let me walk you\nthrough your year 2026." },
    outro: {
        leadIn: { text: 'And that is the whole year.' },
        text: 'That was your 2026.\nThank you for walking with me!',
        card: { title: 'That was', value: '2026', caption: 'See you next year.' },
    },
    scenes: [
        {
            type: 'ridge',
            product: 'web_analytics',
            headline: {
                label: 'Web analytics',
                value: weekly.reduce((sum, point) => sum + point.value, 0),
                format: 'compact',
                caption: 'pageviews from 310K visitors',
            },
            leadIn: { text: 'We set off at the lake.' },
            narration: [
                { text: 'We start at dawn. This ridge is your year\non example.com, one peak per week.' },
                { text: 'Two million pageviews, and the summit\nwas the week of July 30.' },
            ],
            chart: {
                kind: 'series',
                unit: 'pageviews per week',
                points: weekly,
                highlight: { index: 30, label: 'Jul 30 · 68,412' },
            },
        },
        {
            type: 'river',
            product: 'product_analytics',
            headline: {
                label: 'Product analytics',
                value: 18_240,
                format: 'compact',
                caption: 'active people in your best month',
            },
            leadIn: { text: 'Follow me downstream.' },
            narration: [
                { text: 'People kept coming back to your product:\n18 thousand in the best month.' },
                { text: 'The river is that activity, month by\nmonth. It ran widest in September.' },
            ],
            chart: {
                kind: 'series',
                points: monthly([9100, 9800, 11_200, 12_050, 13_400, 15_100, 16_300, 16_900, 18_240, 17_500, 16_800]),
                highlight: { index: 8, label: 'Widest in September' },
            },
        },
        {
            type: 'flags',
            product: 'feature_flags',
            headline: {
                label: 'Feature flags',
                value: 41_600_000,
                format: 'compact',
                caption: 'flag evaluations this year',
            },
            leadIn: { text: 'Up ahead, the flags are flying.' },
            narration: [
                { text: '42 million flag evaluations this year.\nEvery flag here is a careful rollout.' },
                { text: 'Ship it to a few, watch closely,\nthen raise it for everyone.' },
            ],
            chart: { kind: 'ambient', intensity: 1 },
        },
        {
            type: 'dunes',
            product: 'channels',
            headline: { label: 'Where they came from', value: 44, format: 'percent', caption: 'came straight to you' },
            leadIn: { text: 'Now, across the dunes.' },
            narration: [
                { text: 'Where do visitors come from? Each dune\nis a channel, deeper for more people.' },
                { text: 'More than four in ten simply typed\nyour name. They already know you.' },
            ],
            chart: {
                kind: 'shares',
                items: [
                    { label: 'Direct', share: 44 },
                    { label: 'Organic search', share: 27 },
                    { label: 'Referral', share: 11 },
                    { label: 'Everything else', share: 18 },
                ],
            },
        },
        {
            type: 'storm',
            product: 'error_tracking',
            headline: {
                label: 'Error tracking',
                value: 1_284_000,
                format: 'compact',
                caption: 'exceptions caught this year',
            },
            leadIn: { text: 'Hmm. Clouds are gathering.' },
            narration: [
                { text: 'Storms happen. Error tracking caught\n1.3 million exceptions this year.' },
                { text: 'Every flash is a bug you saw\nbefore your customers told you.' },
            ],
            chart: { kind: 'ambient', intensity: 1 },
        },
        {
            type: 'tide',
            product: 'new_people',
            headline: {
                label: 'New people',
                value: 212_400,
                format: 'compact',
                caption: 'new people, January to November',
            },
            leadIn: { text: 'Come along, down to the sea.' },
            narration: [
                { text: 'New people kept arriving, and\nthe tide rose month after month.' },
                { text: 'From 9 thousand in January\nto 31 thousand in November.' },
            ],
            chart: {
                kind: 'series',
                points: monthly([9200, 9900, 12_800, 14_100, 15_900, 16_400, 18_800, 20_300, 24_900, 28_700, 31_400]),
            },
        },
        {
            type: 'fireflies',
            product: 'session_replay',
            headline: {
                label: 'Session replay',
                value: 486_000,
                format: 'compact',
                caption: 'sessions recorded this year',
            },
            leadIn: { text: 'Night is falling. Look closer.' },
            narration: [
                { text: 'Every light is a session someone\ncould replay to see what happened.' },
                { text: '61 thousand recordings in November,\nup from 28 thousand in January.' },
            ],
            chart: {
                kind: 'series',
                points: monthly([
                    28_000, 30_500, 33_000, 36_200, 39_000, 42_800, 45_100, 49_000, 55_400, 66_000, 61_000,
                ]),
            },
        },
        {
            type: 'aurora',
            product: 'llm_analytics',
            headline: {
                label: 'LLM analytics',
                value: 7_930_000,
                format: 'compact',
                caption: 'AI generations traced this year',
            },
            leadIn: { text: 'Further north, the sky lights up.' },
            narration: [
                { text: 'These are your AI calls: 8 million\ngenerations traced this year.' },
                { text: 'LLM analytics shows what each one\ncost and how it went.' },
            ],
            chart: {
                kind: 'series',
                points: monthly([
                    40_000, 120_000, 210_000, 330_000, 310_000, 450_000, 610_000, 880_000, 1_240_000, 1_720_000,
                    2_020_000,
                ]),
            },
        },
        {
            type: 'constellation',
            product: 'mcp_analytics',
            headline: {
                label: 'MCP analytics',
                value: 3_410_000,
                format: 'compact',
                caption: 'tool calls from agents since June',
            },
            leadIn: { text: 'One more thing, up in the stars.' },
            narration: [
                { text: 'Your newest constellation is MCP:\n3.4 million tool calls since June.' },
                { text: 'Agents kept busy, and only about\nthree in a hundred calls failed.' },
            ],
            chart: {
                kind: 'series',
                points: monthly([0, 0, 0, 0, 0, 60_000, 190_000, 380_000, 640_000, 960_000, 1_180_000]).slice(5),
            },
        },
    ],
}
