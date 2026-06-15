import test from 'node:test';
import assert from 'node:assert';
import { getDataSourceUrl, type DataSourceKey } from './data-sources.ts';

test('getDataSourceUrl should return correct URLs for all sources', () => {
    const symbol = 'AAPL';
    const symbolWithSpecialChars = 'NICA & CO';

    const cases: { key: DataSourceKey; expected: string; input: string }[] = [
        {
            key: 'merolagani',
            input: symbol,
            expected: `https://merolagani.com/CompanyDetail.aspx?symbol=${symbol}#0`
        },
        {
            key: 'sharesansar',
            input: symbol,
            expected: `https://www.sharesansar.com/company/${symbol}`
        },
        {
            key: 'nepsealpha',
            input: symbol,
            expected: `https://nepsealpha.com/search?q=${symbol}`
        },
        {
            key: 'nepalipaisa',
            input: symbol,
            expected: `https://nepalipaisa.com/company/${symbol}`
        },
        {
            key: 'moneymitra',
            input: symbol,
            expected: `https://moneymitra.com/login/?next=/guru-mantra/company/${symbol}/`
        },
        {
            key: 'merolagani',
            input: symbolWithSpecialChars,
            expected: `https://merolagani.com/CompanyDetail.aspx?symbol=${encodeURIComponent(symbolWithSpecialChars)}#0`
        }
    ];

    cases.forEach(({ key, expected, input }) => {
        assert.strictEqual(getDataSourceUrl(key, input), expected, `Failed for key: ${key} with input: ${input}`);
    });
});

test('getDataSourceUrl should return null for unsupported keys', () => {
    // @ts-expect-error Testing invalid runtime input
    assert.strictEqual(getDataSourceUrl('unsupported', 'AAPL'), null);
});

test('getDataSourceUrl should return null for "ask" key which is in type but not in DATA_SOURCES', () => {
    assert.strictEqual(getDataSourceUrl('ask', 'AAPL'), null);
});
