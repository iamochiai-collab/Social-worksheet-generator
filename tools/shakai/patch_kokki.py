# こっきカード用:「はじめの かず」「まいすう」(unit.per)を 100 より 大きい 数まで(unit.perMax)、
# ラベルを unit.fromLabel に できるように する(算数の template を 入れなおしたら もう一度 あてる)
import pathlib
p = pathlib.Path('src/template.html')
s = p.read_text(encoding='utf-8')
def R(a, b):
    global s
    if b in s:
        return
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)
R('<label id="fromWrap" hidden>はじめの かず<select id="from"></select></label>', '<label id="fromWrap" hidden><span id="fromLbl">はじめの かず</span><select id="from"></select></label>')
R('if (!no && su.from.length === 1 && src.per) props = { per: src.per, starts: src.starts, defaultCount: src.defaultCount };', 'if (!no && su.from.length === 1 && src.per) props = { per: src.per, starts: src.starts, defaultCount: src.defaultCount, perMax: src.perMax, fromLabel: src.fromLabel };')
R('const f0 = Number(el.from.value) || 1, maxPages = Math.max(1, Math.ceil((101 - f0) / unit.per));', 'const f0 = Number(el.from.value) || 1, maxPages = Math.max(1, Math.ceil(((unit.perMax || 100) + 1 - f0) / unit.per));')
R('label = (c) => `${c}まい(${f0}〜${Math.min(100, f0 + c * unit.per - 1)})`;', 'label = (c) => `${c}まい(${f0}〜${Math.min(unit.perMax || 100, f0 + c * unit.per - 1)})`;')
R('if (spec.from > 100) break;', 'if (spec.from > (unit.perMax || 100)) break;')
R('    el.fromWrap.hidden = !unit?.starts;\n', '    el.fromWrap.hidden = !unit?.starts;\n    { const fl = document.getElementById("fromLbl"); if (fl) fl.textContent = unit?.fromLabel || "はじめの かず"; }\n')
p.write_text(s, encoding='utf-8')
print('ok')
