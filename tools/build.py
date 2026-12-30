import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json, re, base64, hashlib, os, copy
from bs4 import BeautifulSoup, NavigableString
from PIL import Image

D = json.load(open('assets/dingwitch-clone.json'))
OUT = '../public'
os.makedirs(f'{OUT}/img', exist_ok=True)

# ---------- images ----------
srcmap = {}
def save_data(url, data):
    head, b64 = data.split(',', 1)
    ext = {'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/gif': 'gif'}.get(head[5:].split(';')[0], 'png')
    raw = base64.b64decode(b64)
    name = 'img/' + hashlib.md5(url.encode()).hexdigest()[:10] + '.' + ext
    p = f'{OUT}/{name}'
    open(p, 'wb').write(raw)
    if ext in ('png', 'jpg', 'webp'):
        im = Image.open(p)
        if im.width > 1400:
            im.thumbnail((1400, 1400))
            im.save(p, quality=85) if ext == 'jpg' else im.save(p)
    return name
for u, data in D['imgs'].items():
    srcmap[u] = save_data(u, data)

# local replacements for images the browser could not export
prof = Image.open('assets/profile-source.jpg').convert('RGB'); prof.thumbnail((900, 1300)); prof.save(f'{OUT}/img/profile.jpg', quality=85)
def local_for(u):
    if 'IMG_6975' in u: return 'img/profile.jpg'
    if '%EB%B9%97%EC%9E%90%EB%A3%A8' in u or '빗자루' in u: return 'img/witch-broom.png'
    if 'youtube-logo' in u: return 'img/sns-youtube.png'
    if 'Naver-blog' in u: return 'img/sns-blog.png'
    if 'Instagram' in u: return 'img/sns-instagram.png'
    return None

def fix_imgs(soup):
    for im in soup.find_all('img'):
        u = im.get('src', '')
        new = srcmap.get(u) or local_for(u)
        if new: im['src'] = new
        else: print('NO IMAGE FOR', u[:90])
        im.attrs.pop('srcset', None)

# ---------- main page ----------
s = BeautifulSoup(D['root'], 'lxml')
for e in s.select('[data-lastpass-icon-root]'): e.decompose()

# remove ebook + youtube sections
for i in ['book-section', 'youtube-section']:
    s.find(id=i).decompose()

# nav: 강의 · 무료특강 · 의뢰문의 + 디자인 의뢰하기 버튼
nav = s.find(id='desktop-nav')
tpl = nav.find(id='nav-link-class')
s.find(id='nav-link-ebook').decompose(); s.find(id='nav-link-youtube').decompose()
free = copy.copy(tpl); free['id'] = 'nav-link-free'; free.find('span').string = '무료특강'
tpl.insert_after(free)
req = s.new_tag('button', id='nav-link-request', **{'class': 'dw-req-btn'}); req.string = '디자인 의뢰하기'
nav.append(req)
s.find(id='mobile-menu-toggle-btn').parent.insert(0, BeautifulSoup('<button id="mobile-request-btn" class="dw-req-btn dw-req-sm">디자인 의뢰하기</button>', 'html.parser'))

# stats: show cards (count-up runs in script)
for sid, val in [('stat-card-students', '500'), ('stat-card-rating', '4.9'), ('stat-card-followers', '1만'), ('stat-card-projects', '120')]:
    c = s.find(id=sid); c['style'] = 'opacity: 1;'
    for t in c.find_all(string=True):
        if t.strip() in ('0', '0.0'):
            t.parent['data-count'] = val; break

# class card: 바이브코딩 → 유튜브 자동화
card = s.find(id='class-card-vibe-coding-class'); card['id'] = 'class-card-youtube-automation-class'
img = card.find('img'); img['alt'] = '유튜브 자동화 마스터반'
img['src'] = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
for sp in card.find_all('span'):
    if sp.string and sp.string.strip() == '초급-상급': sp.string = '초급'
    if sp.string and '총 10강' in sp.string: sp.string = '4주 VOD + 과제 피드백'
card.find('h3').string = '유튜브 자동화 마스터반'
card.find('p').string = '채널이 처음이어도 OK!\nAI로 기획·대본·편집까지 자동화하는 유튜브 운영법을 알려드립니다'
card.find('button')['id'] = 'class-enroll-btn-youtube-automation-class'
for i, b in enumerate(s.select('[id^="class-enroll-btn-"]')): b['data-modal'] = str(i)

# 무료특강 대기 section (after reviews)
FREE = open('free_section.html').read()
s.find(id='review').insert_after(BeautifulSoup(FREE, 'html.parser'))

# newsletter card -> 오픈채팅방
nl = s.find(id='newsletter-section')
h2 = nl.find('h2'); h2.clear()
h2.append(BeautifulSoup('오픈채팅방에 들어오시면<br/><span class="text-[#FEF08A] drop-shadow-xs">AI디자인 / 디자인 사업 / 무료특강 공지</span>를<br/>가장 먼저 받아보실 수 있습니다', 'html.parser'))
a = nl.find(id='newsletter-subscribe-btn'); a['href'] = 'https://open.kakao.com/o/gQqm78Pf'; a['id'] = 'openchat-join-btn'
a.find('span').string = '오픈채팅방 입장하기'
a.parent.append(BeautifulSoup('<span class="dw-pw">비밀번호 <b>ding</b></span>', 'html.parser'))
a.parent['class'] = a.parent.get('class', []) + ['dw-chat-row']
nl.find('img')['alt'] = '딩마녀 빗자루 캐릭터'

# about: 5단락 -> 3단락
ab = s.find(id='about')
rows = [d for d in ab.find_all('div') if d.get('class') and 'items-start' in d['class'] and 'gap-4' in d['class']]
texts = [
 '저는 <strong class="text-[#580096] font-semibold">15년</strong> 동안 방송국 디자이너로 일하며,<br/>새벽 4시에 일어나 로고디자인 부업을 시작했어요.',
 '크몽에서 <strong class="text-[#580096] font-semibold">누적 175건 이상의 프로젝트</strong>를 진행하며 부업이 사업이 되었고,<br/>지금은 <strong class="text-[#580096] font-semibold">500명 이상의 수강생</strong>과 함께 성장하고 있어요.',
 '<div class="space-y-1"><p>제 경험이 누군가의 시작을 도울 수 있다는 걸 알고 강의를 시작했어요.</p><p class="text-[#580096] font-semibold">당신의 가능성을 딩마녀가 진심으로 응원합니다.</p></div>']
keep = [rows[0], rows[2], rows[4]]
for r in (rows[1], rows[3]): r.decompose()
for r, t in zip(keep, texts):
    box = r.find_all('div', recursive=False)[1]; box.clear(); box.append(BeautifulSoup(t, 'html.parser'))

# hero: floating witch on the right
s.find(id='home-section').append(BeautifulSoup('<img src="img/hero-witch.png" alt="" class="dw-hero-witch" aria-hidden="true"/>', 'html.parser'))

# inquiry: anchor + no external submit
s.find(id='collaboration-inquiry-section').find('form')['data-dw'] = 'inquiry'
form = s.find(id='collaboration-inquiry-section').find('form')
form.find(id='inquiry-submit-btn').parent.append(BeautifulSoup('<p class="dw-msg" role="status"></p>', 'html.parser'))

# FAQ answers (accordion)
for i, txt in enumerate(D['faq']):
    item = s.find(id=f'faq-item-{i}')
    ans = txt.split('A.', 1)[1].strip()
    paras = [p.strip() for p in ans.split('\n') if p.strip()]
    html = ''.join(f'<p>{re.sub(r"(https?://[^ )]+)", r"<a href=\1 target=_blank rel=noopener>\1</a>", p)}</p>' for p in paras)
    item.append(BeautifulSoup(f'<div class="dw-faq-a"><div class="dw-faq-in"><span class="dw-a">A.</span><div>{html}</div></div></div>', 'html.parser'))

fix_imgs(s)
body = str(s.body.decode_contents()) if s.body else str(s)

# ---------- modals ----------
modals = []
for i, m in enumerate(D['modals']):
    ms = BeautifulSoup(m, 'html.parser')
    for d in ms.find_all('div'):
        if d.get('class') and 'items-baseline' in d['class'] and '원' in d.get_text():
            d.decompose(); break
    if i == 2:
        rep = {
            ' 10강 VOD': ' VOD 강의',
            '바이브코딩 마스터반': '유튜브 자동화 마스터반',
            '구글AI스튜디오로 자사 홈페이지, 포트폴리오 만드는 법을 알려드립니다': '채널이 처음이어도 OK! AI로 기획·대본·편집까지 자동화하는 유튜브 운영법을 알려드립니다',
            '구글 AI 스튜디오로 기획부터 사이트 배포까지 배우고 싶은 분': '유튜브 채널을 처음 시작하려는 분',
            '나의 브랜딩 / 회사 홈페이지를 직접 만들어 보고 싶은 분': '기획·대본·편집에 시간이 너무 많이 드는 분',
            '코딩과 디자인은 못하지만, 홈페이지 제작을 해보고 싶은 분': 'AI로 콘텐츠 제작을 자동화하고 싶은 분',
            '꽃집 홈페이지': '채널 기획 & 콘셉트',
            '프롬프트 작성법, 배포(구글, Netlify), 도메인, 에러수정': 'AI로 채널 주제와 타깃 정하기, 채널 브랜딩',
            '필라테스 홈페이지': '대본 작성 자동화',
            '브랜딩, 미드저니 생성, 상담신청폼, DB관리': 'AI로 주제 리서치, 대본 작성, 썸네일 문구 만들기',
            '인테리어 회사 홈페이지': '편집 자동화',
            '인터렉션, 애니메이션 적용': '나레이션, 자막, 컷 편집 자동화와 썸네일 제작',
            '포트폴리오 회사 홈페이지': '업로드 & 채널 운영',
            '유지보수, 코딩수정, 사이트 전달': '업로드 루틴, 쇼츠 만들기, 채널 성장과 수익화',
            '구글AI스튜디오 프롬프트 챗봇': '유튜브 기획·대본 AI 프롬프트',
            '챗GPT 이미지 생성 프롬프트 리스트': '썸네일 템플릿',
            '홈페이지용 추천 폰트 리스트': '편집 자동화 워크플로',
            '퀄리티 올리는 인터렉션/애니메이션 프롬프트': '쇼츠 제작 가이드',
            '홈페이지 완성도 셀프 체크리스트': '채널 운영 체크리스트',
        }
        for t in ms.find_all(string=True):
            k = str(t)
            if k in rep: t.replace_with(rep[k])
        # no value amounts for the new class
        for t in ms.find_all(string=re.compile(r'^\s*\d+만\s*(원)?\s*(상당)?\s*$')):
            t.parent.decompose()
    m_root = ms.find(id='curriculum-modal'); m_root['id'] = f'curriculum-modal-{i}'
    for b in ms.find_all('button'):
        if b.get_text(strip=True) == '사전 신청하기':
            b['data-goto'] = 'free-class-section'; b.find(string=re.compile('사전 신청하기')).replace_with('무료특강 대기하기')
    fix_imgs(ms)
    modals.append(f'<template id="tpl-modal-{i}">{ms}</template>')

css = D['css']
page = open('shell.html').read().replace('/*SITECSS*/', css).replace('<!--BODY-->', body).replace('<!--MODALS-->', '\n'.join(modals)).replace('/*FCJS*/', open('fc.js').read())
open(f'{OUT}/index.html', 'w').write(page)
print('size', len(page))
