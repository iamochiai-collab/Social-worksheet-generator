# くにの じょうほうカード用:問題の 図を 文より 上に 出す(p.figTop)。
# 「上に じょうほう、下で こたえる」形にするため(算数の template を 入れなおしたら もう一度 あてる)
import pathlib
p = pathlib.Path('src/template.html')
s = p.read_text(encoding='utf-8')
def R(a, b):
    global s
    if b in s:
        return
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)
R('''      <section class="block word"${da}>
        <div class="block-head">${no}<span class="block-text">${tk(a.text)}</span>''', '''      <section class="block word"${da}>
        ${p.figTop ? `<div class="fig-top">${fig(p, K?.kfig)}</div>` : ""}<div class="block-head">${no}<span class="block-text">${tk(a.text)}</span>''')
R('''        ${p.side ? `<div class="side">${fig(p, K?.kfig)}${workspaceHtml(ws, policy, p, K?.lines)}</div>${calc}` : `${fig(p, K?.kfig)}${calc}''', '''        ${p.side ? `<div class="side">${fig(p, K?.kfig)}${workspaceHtml(ws, policy, p, K?.lines)}</div>${calc}` : `${p.figTop ? "" : fig(p, K?.kfig)}${calc}''')
R('.fig-wrap { position: relative; max-width: 100%; display: flow-root; }\n', '.fig-wrap { position: relative; max-width: 100%; display: flow-root; }\n.fig-top { margin: 0 0 4mm; }\n')
p.write_text(s, encoding='utf-8')
print('ok')
