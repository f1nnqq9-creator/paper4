"""Build the static browser bundle and fail on incomplete or lossy input."""
import collections, html, json, re
from fills import reading_copy
from pathlib import Path
from html.parser import HTMLParser

root = Path(__file__).resolve().parent
def read(name):
    return (root / name).read_text(encoding='utf-8')
def clean(s):
    return re.sub(r'\[span_\d+\]\((?:start|end)_span\)', '', s)
def inline(s):
    s = html.escape(s, quote=False).replace('&lt;br&gt;', '<br>')
    s = re.sub(r'\*\*([^*]+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<!\w)\*([^*\n<>]+?)\*(?!\w)', r'<em>\1</em>', s)
    s = re.sub(r'~~(.+?)~~', r'<s>\1</s>', s)
    return re.sub(r'\x60(.+?)\x60', r'<code>\1</code>', s)

def markup(source):
    result = []
    rows = []
    def table():
        if not rows:
            return
        result.append('<div class="scroll-table" tabindex="0"><table>')
        for index, row in enumerate(rows):
            tag = 'td' if index else 'th'
            result.append('<tr>' + ''.join(f'<{tag}>{inline(v.strip())}</{tag}>' for v in row) + '</tr>')
        result.append('</table></div>')
        rows.clear()
    for raw in source.splitlines():
        l = raw.strip()
        if l.startswith('|') and l.endswith('|'):
            if not re.fullmatch(r'[-|: ]+',l):
                rows.append(l[1:-1].split('|'))
            continue
        table()
        if not l:
            continue
        cls = ''
        if l.startswith('> '):
            cls = 'caption'
            l = l[2:]
        elif l.startswith('- '):
            cls = 'bullet' if raw.startswith('-') else 'bullet indent'
            l = l[2:]
        elif raw[0].isspace():
            cls = 'indent'
        elif l.startswith('**') and l.endswith('**'):
            cls = 'heading'
        result.append(f'<p class="{cls}">{inline(l)}</p>')
    table()
    return '\n'.join(result)

class Words(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.data = ''
        self.feed(source)
    def handle_data(self, data):
        self.data += data

def comparable(s):
    s = re.sub(r'(?m)^\s*\|[| :\-]+[|]\s*$','',s)
    s = re.sub(r'(?m)^\s*[->] ', '', s)
    return re.sub(r'[\s|*\x60~]|<br>', '', s)

def build():
    groups, topics, marks, questions = {}, {}, {}, []
    for line in read('topics.txt').splitlines():
        if line.startswith('# '):
            group, icon = line[2:].split('|')
            groups[group] = icon
        else:
            code, name, tip, phrase, example = line.split('|')
            assert code not in topics
            topics[code] = dict(group=group, name=name, tip=tip, phrase=phrase, example=example)
    for line in read('mapping.txt').splitlines():
        if line.startswith('20'):
            year = line
            marks[year] = []
        else:
            tokens = line.split()
            assert len(tokens)==6, line
            marks[year].extend(zip(tokens[::2],tokens[1::2]))
    assert set(marks)=={p.stem for p in root.glob('2*.md')}
    followups = {}
    for line in read('followups.txt').splitlines():
        if line.startswith('# '):
            year = line[2:]
            followups[year] = []
        else:
            assert line.endswith('?'), line
            followups[year].append(line)
    intros = {}
    for year in marks:
        src = clean(read(year+'.md'))
        intro, *sections = re.split(r'(?m)^## ', src)
        intros[year] = intro.strip()
        assert len(sections) == len(followups[year]) == len(marks[year]) == src.count('### PART A') == src.count('### PART B'),year
        for i, section in enumerate(sections):
            code, zh = marks[year][i]
            topic, task = code[:2], code[2:]
            assert topic in topics and task in list('apdcewv'), code
            heading, partA, passage, partB, response = re.split(r'(?m)^### (PART [AB] [^\n]+)\n',section)
            no, title = heading.strip().split(' ',1)
            assert no == f'{i//3+1}.{i%3+1}', (year,no)
            lines = passage.rstrip().splitlines()
            text = '\n'.join(lines[:-5]).strip()
            prompt = '\n'.join(lines[-5:])
            assert 'talk about' in lines[-5] and all(l.startswith('- ') for l in lines[-4:]),prompt
            answers = [l for l in response.splitlines() if l.strip() and l.strip()!='---']
            assert len(answers)==8 and all(l.startswith(str(j)+'. ') for j,l in enumerate(answers,1)),answers
            a, p, b = markup(text), markup(prompt), [inline(l[3:]) for l in answers]
            q = dict(id=year+'-'+no, year=year, no=no, title=title, zh=zh, topic=topic, task=task,
                     partA=partA, partB=partB, follow=followups[year][i], a=a, p=p, b=b)
            restored = '\n'.join([heading,partA,Words(a).data, Words(p).data,partB]+
                       [str(j)+'. '+Words(l).data for j,l in enumerate(b,1)])
            original = re.sub(r'(?m)^### |^---\s*$', '', section)
            assert comparable(original)==comparable(restored), (year,no, title)
            edited = reading_copy(q)
            if edited != q['a']:
                q['reading'] = edited
            questions.append(q)
    assert set(topics)=={q['topic'] for q in questions}
    assert len(set(q['id'] for q in questions)) == len(questions)
    for yr in marks:
        stats = collections.Counter(q['task'] for q in questions if q['year']==yr)
        print(yr,len(marks[yr]),dict(stats))
    print(len(questions), 'sets,',sum(len(q['b']) for q in questions),'IR,',len(topics),'topics')
    data = dict(groups=groups, topics=topics, questions=questions, intros=intros)
    (root/'bank.js').write_text('const BANK = '+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')

def build_reports():
    reports = {}
    pages = ['180–183','180–183','182–186','179–183','174–176','180–183',
             '179–182','183–186','130–131','125–126','130–132','177–181',
             '180–184','180–184','179–182']
    for year, printed in enumerate(pages, 2012):
        text = read(f'report-{year}.md').strip().split('\n\n', 1)[1]
        body, headings = [], []
        for block in text.split('\n\n'):
            heading = re.fullmatch(r'(#{2,4}) (.+)', block)
            if heading:
                level = len(heading[1])
                title = heading[2]
                body.append(f'<h{level} id="part-{len(headings)}" tabindex="-1">{inline(title)}</h{level}>')
                headings.append([level, title])
            elif block.startswith('|'):
                table = markup(block).replace('&lt;u&gt;', '<u>').replace('&lt;/u&gt;', '</u>')
                body.append(table.replace('<td>', '<td><span>').replace('</td>', '</span></td>').replace('<br>', '</span><span>'))
            else:
                body.append(markup(block))
        rendered = '\n'.join(body)
        raw = re.sub(r'(?m)^#{2,4} |</?u>', '', text)
        assert comparable(raw) == comparable(Words(rendered).data), year
        assert rendered.count('<table>') == (2 if 2013 <= year <= 2015 else 0)
        assert 'School-based Assessment' in text
        assert ('## Paper 4' in text) == (year not in (2020, 2021, 2022))
        reports[year] = dict(pages=printed, headings=headings, body=rendered)
    (root/'reports.js').write_text('const FULL_REPORTS = '+json.dumps(reports, ensure_ascii=False)+';\n', encoding='utf-8')


def build_workshop():
    bank = json.loads(read('bank.js').split(' = ', 1)[1].strip()[:-1])
    topics = bank['topics']
    questions = {q['id']:q for q in bank['questions']}
    guides, cards = {}, []
    for line in read('guides.txt').splitlines():
        key, label, idea, example = line.split('|')
        assert key not in guides and label == questions[key]['zh'] and idea and example, key
        guides[key] = [idea, example]
    assert guides.keys() == questions.keys()
    for line in read('patterns.txt').splitlines():
        scene, hint, template, *fills = line.split('|')
        assert len(fills) == template.count('...') > 0 and all(fills)
        cards.append(dict(kind='line', scene=scene, note=hint, text=template.replace('...', '…'), fills=fills))
    counts = collections.Counter()
    for line in read('lexicon.txt').splitlines():
        key, *parts = line.split('|')
        if len(parts) == 2:
            parts.insert(0, topics[key]['phrase'])
        phrase, meaning, example = parts
        assert key in topics and phrase and meaning and example
        cards.append(dict(kind='word', topic=key, text=phrase, note=meaning, example=example))
        counts[key] += 1
    assert set(counts)==set(topics) and min(counts.values()) >= 3
    assert len({card['text'] for card in cards}) == len(cards)
    data = dict(guides=guides, cards=cards)
    (root/'lessons.js').write_text('const LESSONS = '+json.dumps(data, ensure_ascii=False)+';\n',encoding='utf-8')
    print(len(guides), 'guides,', len(cards), 'practice cards')


if __name__ == '__main__':
    build()
    build_reports()
    build_workshop()
