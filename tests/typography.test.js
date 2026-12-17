const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const { parseHTML } = require('linkedom');

function fixture(saved = {}) {
    const { window, document } = parseHTML(`<html><body>
        <div data-message-id="a" data-message-author-role="user">Q</div>
        <div data-chatgpt-search-message-ids="b"><p data-conversation-role="assistant">A</p></div>
    </body></html>`);
    const frames = [];
    let onChanged;
    const context = vm.createContext({
        window, document, MutationObserver: window.MutationObserver,
        requestAnimationFrame: f => frames.push(f),
        chrome: {
            storage: {
                sync: { get: (defaults, cb) => cb({ ...defaults, ...saved }) },
                onChanged: { addListener: fn => { onChanged = fn; } }
            },
            runtime: { onMessage: { addListener() {} } }
        }
    });
    for (const name of ['content', 'inject']) {
        vm.runInContext(readFileSync(__dirname + '/../extension/' + name + '.js', 'utf8'), context);
    }
    const message = (id, role) => vm.runInContext('JSON.parse', context)(JSON.stringify({
        message: { id, author: { role }, create_time: 1780000000 }
    }));
    message('a', 'user');
    message('b', 'assistant');
    return {
        document, message,
        change(values) {
            onChanged(Object.fromEntries(Object.entries(values).map(([k, newValue]) => [k, { newValue }])), 'sync');
        },
        async times() {
            await Promise.resolve();
            while (frames.length) frames.shift()();
            return [...document.querySelectorAll('time.chatgpt-timestamp')];
        }
    };
}

test('preserve legacy defaults, change font independently, disable and re-enable', async () => {
    const p = fixture({ fontSize: '1rem', dateFormat: 'HH:mm:ss' });
    async function check(font, style) {
        const times = await p.times();
        assert.equal(times.length, 2);
        for (const t of times) {
            assert.equal(t.style.fontFamily, font);
            assert.equal(t.style.fontStyle, style);
            assert.equal(t.style.fontSize, '1rem');
            assert.match(t.textContent, /^\d\d:\d\d:\d\d$/);
        }
    }
    await check('inherit', 'italic');
    p.change({ italic: false });
    await check('inherit', 'normal');
    p.change({ fontFamily: 'Georgia, serif' });
    await check('Georgia, serif', 'normal');
    p.change({ enabled: false });
    assert.equal((await p.times()).length, 0);
    p.change({ enabled: true, italic: true });
    await check('Georgia, serif', 'italic');
});

test('restored preferences apply to new messages and recycled nodes without duplicating timestamps', async () => {
    const p = fixture({ fontFamily: 'monospace', italic: false });
    assert.equal((await p.times()).length, 2);
    p.document.querySelector('[data-message-id]').setAttribute('data-message-id', 'c');
    assert.equal((await p.times()).length, 1);
    p.message('c', 'user');
    const times = await p.times();
    assert.equal(times.length, 2);
    for (const t of times) {
        assert.equal(t.style.fontFamily, 'monospace');
        assert.equal(t.style.fontStyle, 'normal');
    }
});

for (const [browser, site] of [['en', 'ja'], ['ja', 'en']]) {
    test('font settings from ' + browser + ' popup work on ' + site + ' site after navigation', async () => {
        const p = fixture();
        const { document: popup } = parseHTML(readFileSync(__dirname + '/../extension/popup.html', 'utf8'));
        const labels = require('../extension/_locales/' + browser + '/messages.json');
        assert.ok(labels.font.message && labels.italic.message);
        const font = popup.querySelector('option[value="Georgia, serif"]').value;
        p.document.documentElement.lang = site;
        p.change({ fontFamily: font, italic: false });
        await p.times();
        p.document.body.innerHTML = '<section data-chatgpt-search-message-ids="next"><div data-conversation-role="assistant">' +
            (site === 'ja' ? '回答' : 'Answer') + '</div></section>';
        p.message('next', 'assistant');
        const times = await p.times();
        assert.equal(times.length, 1);
        assert.equal(times[0].style.fontStyle, 'normal');
        assert.equal(times[0].style.fontFamily, 'Georgia, serif');
    });
}
