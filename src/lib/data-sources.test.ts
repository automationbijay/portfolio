import test from 'node:test';
import assert from 'node:assert';
import { getDataSourceUrl, type DataSourceKey } from './data-sources.ts';

test('getDataSourceUrl should return correct URLs for all sources and handle URL encoding', () => {
    const symbol = 'NABIL';
    const specialSymbol = 'NFC & SYMBOL';

    const cases: { key: DataSourceKey; expected: string; testSymbol: string }[] = [
        {
            key: 'merolagani',
            testSymbol: symbol,
            expected: `https://merolagani.com/CompanyDetail.aspx?symbol=${symbol}#0`
        },
        {
            key: 'sharesansar',
            testSymbol: symbol,
            expected: `https://www.sharesansar.com/company/${symbol}`
        },
        {
            key: 'nepsealpha',
            testSymbol: specialSymbol,
            expected: `https://nepsealpha.com/search?q=${encodeURIComponent(specialSymbol)}`
        },
        {
            key: 'nepalipaisa',
            testSymbol: symbol,
            expected: `https://nepalipaisa.com/company/${symbol}`
        },
        {
            key: 'moneymitra',
            testSymbol: symbol,
            expected: `https://moneymitra.com/login/?next=/guru-mantra/company/${symbol}/`
        }
    ];

    cases.forEach(({ key, expected, testSymbol }) => {
        assert.strictEqual(getDataSourceUrl(key, testSymbol), expected, `Failed for key: ${key}`);
    });
});

test('getDataSourceUrl should return null for unsupported keys', () => {
    // @ts-expect-error Testing invalid runtime input
    assert.strictEqual(getDataSourceUrl('unsupported', 'AAPL'), null);
});

test('getDataSourceUrl should return null for "ask" key which is in type but not in DATA_SOURCES', () => {
    assert.strictEqual(getDataSourceUrl('ask', 'AAPL'), null);
});
