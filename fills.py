"""Reading-only reconstructions of obscured text. The input files are unchanged."""
import re

def reading_copy(q):
    source = q['a']
    def mark(s):
        return '<ins title="按上下文推補，並非核實原文">' + s + '</ins>'
    if q['id'] == '2025-1.3':
        source, n = re.subn(r' <em>\(註：原圖表文字部分被遮擋，[^\n]*?</em>, Smartphone',
            ', worldwide PC sales fell again in 2023 and 2024. ' + mark('Sales') +
            ' of PCs dropped by 20% from the ' + mark('earlier level.') + ' Smartphone',source)
        assert n==1
    elif q['id'] == '2025-4.3':
        source = source.replace('<em>(註：原卷部分文字被標題/版面覆蓋)</em> ...',
            mark('groups around the world are working towards the United Nations’ Sustainable'))
        source = source.replace('<em>(註：原句此處有掃描缺字)</em> ...',
            mark('to put these values into practice, for instance by asking for a donation to charity instead of a'))
    elif q['id'] == '2025-7.1':
        source = source.replace('<em>(註：原句此處部分文字被遮擋)</em> ... go through cycles and temperament',
            mark('described how the behaviour of bees can change. "Bees') + ' go through cycles and ' +
            mark('can vary in') + ' temperament')
    assert '註：' not in source
    return source
