# -*- coding: utf-8 -*-
"""
중학교 2학년 기술 수업 첫 시간용 '과학 vs 기술' 퀴즈 PPT 생성 스크립트.

- 16:9 (13.333 x 7.5 inch)
- 정답 / 해설은 슬라이드쇼에서 Enter(클릭)를 누를 때마다 하나씩 나타남
  (python-pptx는 애니메이션을 지원하지 않으므로 slide XML의 <p:timing>에
   'clickEffect' 등장 애니메이션을 직접 주입한다)
"""

import copy
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
from lxml import etree

# ---------------------------------------------------------------- 색상 팔레트
NAVY       = RGBColor(0x14, 0x1B, 0x34)   # 표지 배경
INK        = RGBColor(0x21, 0x25, 0x29)   # 본문 텍스트
SUB        = RGBColor(0x86, 0x8E, 0x96)   # 보조 텍스트
WHITE      = RGBColor(0xFF, 0xFF, 0xFF)
SCI        = RGBColor(0x1C, 0x6D, 0xD0)   # 과학 = 파랑 (Why)
SCI_BG     = RGBColor(0xE7, 0xF1, 0xFD)
TECH       = RGBColor(0xF0, 0x6A, 0x0C)   # 기술 = 주황 (How)
TECH_BG    = RGBColor(0xFF, 0xF2, 0xE6)
OK         = RGBColor(0x2F, 0x9E, 0x44)   # 정답 = 초록
CARD       = RGBColor(0xF5, 0xF6, 0xF8)   # 해설 카드
LINE       = RGBColor(0xDE, 0xE2, 0xE6)
GOLD       = RGBColor(0xFF, 0xC1, 0x07)

FONT = 'Malgun Gothic'

SW = Inches(13.333)   # slide width
SH = Inches(7.5)      # slide height


# ---------------------------------------------------------------- 공통 헬퍼
def set_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def textbox(slide, x, y, w, h, lines, *, size=16, color=INK, bold=False,
            align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, space_after=6,
            line_spacing=1.15, wrap=True):
    """lines: 문자열 또는 (텍스트, 옵션dict) 리스트."""
    box = slide.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.word_wrap = wrap
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = Emu(0)
    tf.margin_top = tf.margin_bottom = Emu(0)

    if isinstance(lines, str):
        lines = [lines]

    for i, item in enumerate(lines):
        opt = {}
        if isinstance(item, tuple):
            text, opt = item
        else:
            text = item
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = text
        p.alignment = opt.get('align', align)
        p.space_after = Pt(opt.get('space_after', space_after))
        p.line_spacing = opt.get('line_spacing', line_spacing)
        f = p.font
        f.name = FONT
        f.size = Pt(opt.get('size', size))
        f.bold = opt.get('bold', bold)
        f.color.rgb = opt.get('color', color)
    return box


def rect(slide, x, y, w, h, fill=None, line=None, shape=MSO_SHAPE.RECTANGLE,
         radius=None, line_w=1.25):
    sp = slide.shapes.add_shape(shape, x, y, w, h)
    if radius is not None:
        try:
            sp.adjustments[0] = radius
        except (IndexError, ValueError):
            pass
    if fill is None:
        sp.fill.background()
    else:
        sp.fill.solid()
        sp.fill.fore_color.rgb = fill
    if line is None:
        sp.line.fill.background()
    else:
        sp.line.color.rgb = line
        sp.line.width = Pt(line_w)
    sp.shadow.inherit = False
    if sp.has_text_frame:
        sp.text_frame.word_wrap = True
    return sp


def card_text(shape, lines, *, size=16, color=INK, bold=False,
              align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.MIDDLE,
              ml=0.22, mr=0.22, space_after=4, line_spacing=1.15):
    tf = shape.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = Inches(ml)
    tf.margin_right = Inches(mr)
    tf.margin_top = Inches(0.08)
    tf.margin_bottom = Inches(0.08)

    if isinstance(lines, str):
        lines = [lines]
    for i, item in enumerate(lines):
        opt = {}
        if isinstance(item, tuple):
            text, opt = item
        else:
            text = item
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = text
        p.alignment = opt.get('align', align)
        p.space_after = Pt(opt.get('space_after', space_after))
        p.line_spacing = opt.get('line_spacing', line_spacing)
        f = p.font
        f.name = FONT
        f.size = Pt(opt.get('size', size))
        f.bold = opt.get('bold', bold)
        f.color.rgb = opt.get('color', color)
    return shape


# ------------------------------------------------- 클릭(Enter) 애니메이션 주입
P_NS = 'http://schemas.openxmlformats.org/presentationml/2006/main'
A_NS = 'http://schemas.openxmlformats.org/drawingml/2006/main'

# presetID: 10 = 밝기 변화(Fade), 2 = 날아오기(Fly In)
EFFECTS = {
    'fade':  dict(presetID=10, subtype=0, filter='fade'),
    'up':    dict(presetID=2, subtype=4, filter='wipe(up)'),
    'left':  dict(presetID=2, subtype=8, filter='wipe(left)'),
    'right': dict(presetID=2, subtype=2, filter='wipe(right)'),
    'zoom':  dict(presetID=23, subtype=0, filter='fade'),
}


def _effect_xml(spid, ids, effect, dur, node_type, delay):
    e = EFFECTS[effect]
    return f'''
      <p:par>
        <p:cTn id="{ids[0]}" presetID="{e['presetID']}" presetClass="entr"
               presetSubtype="{e['subtype']}" fill="hold" grpId="0" nodeType="{node_type}">
          <p:stCondLst><p:cond delay="{delay}"/></p:stCondLst>
          <p:childTnLst>
            <p:set>
              <p:cBhvr>
                <p:cTn id="{ids[1]}" dur="1" fill="hold">
                  <p:stCondLst><p:cond delay="0"/></p:stCondLst>
                </p:cTn>
                <p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>
                <p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst>
              </p:cBhvr>
              <p:to><p:strVal val="visible"/></p:to>
            </p:set>
            <p:animEffect transition="in" filter="{e['filter']}">
              <p:cBhvr>
                <p:cTn id="{ids[2]}" dur="{dur}"/>
                <p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>
              </p:cBhvr>
            </p:animEffect>
          </p:childTnLst>
        </p:cTn>
      </p:par>'''


def add_click_animations(slide, groups, effect='fade', dur=450, stagger=120):
    """
    groups: [[shape, shape, ...], [shape, ...], ...]
            바깥 리스트 1개 = Enter(클릭) 1번.
            같은 그룹 안의 도형들은 한 번의 Enter로 살짝 시차를 두고 함께 등장.
    """
    groups = [g if isinstance(g, (list, tuple)) else [g] for g in groups if g]
    if not groups:
        return

    counter = [3]  # 1: tmRoot, 2: mainSeq

    def nid(n=1):
        start = counter[0]
        counter[0] += n
        return list(range(start, start + n))

    click_blocks = []
    for group in groups:
        eff_xml = []
        for i, shp in enumerate(group):
            eff = effect if isinstance(effect, str) else effect[i]
            eff_xml.append(_effect_xml(
                shp.shape_id, nid(3), eff, dur,
                'clickEffect' if i == 0 else 'withEffect',
                0 if i == 0 else stagger * i))
        gid, pid = nid(2)
        click_blocks.append(f'''
    <p:par>
      <p:cTn id="{gid}" fill="hold">
        <p:stCondLst><p:cond delay="indefinite"/></p:stCondLst>
        <p:childTnLst>
          <p:par>
            <p:cTn id="{pid}" fill="hold">
              <p:stCondLst><p:cond delay="0"/></p:stCondLst>
              <p:childTnLst>{''.join(eff_xml)}
              </p:childTnLst>
            </p:cTn>
          </p:par>
        </p:childTnLst>
      </p:cTn>
    </p:par>''')

    xml = f'''<p:timing xmlns:p="{P_NS}" xmlns:a="{A_NS}">
  <p:tnLst>
    <p:par>
      <p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot">
        <p:childTnLst>
          <p:seq concurrent="1" nextAc="seek">
            <p:cTn id="2" dur="indefinite" nodeType="mainSeq">
              <p:childTnLst>{''.join(click_blocks)}
              </p:childTnLst>
            </p:cTn>
            <p:prevCondLst>
              <p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond>
            </p:prevCondLst>
            <p:nextCondLst>
              <p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond>
            </p:nextCondLst>
          </p:seq>
        </p:childTnLst>
      </p:cTn>
    </p:par>
  </p:tnLst>
</p:timing>'''

    timing = etree.fromstring(xml)
    sld = slide._element
    old = sld.find(qn('p:timing'))
    if old is not None:
        sld.remove(old)
    sld.append(timing)


# ---------------------------------------------------------------- 슬라이드 틀
def new_slide(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, WHITE)
    return slide


def add_topbar(slide, color):
    rect(slide, Emu(0), Emu(0), SW, Inches(0.13), fill=color)


def add_quiz_header(slide, no, total, kind, accent):
    add_topbar(slide, accent)
    badge = rect(slide, Inches(0.75), Inches(0.42), Inches(1.15), Inches(0.62),
                 fill=accent, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.28)
    card_text(badge, f"Q{no}", size=22, bold=True, color=WHITE,
              align=PP_ALIGN.CENTER, ml=0.05, mr=0.05)
    textbox(slide, Inches(2.05), Inches(0.5), Inches(5.0), Inches(0.5),
            kind, size=15, bold=True, color=accent, anchor=MSO_ANCHOR.MIDDLE)
    textbox(slide, Inches(9.0), Inches(0.5), Inches(3.6), Inches(0.5),
            f"총 {total}문제 중 {no}번째", size=12, color=SUB,
            align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.MIDDLE)


def add_enter_hint(slide, y=Inches(6.98)):
    textbox(slide, Inches(0.75), y, Inches(7.2), Inches(0.35),
            "Enter ▶ 정답 공개     Enter ▶ 해설 공개",
            size=12, color=SUB, anchor=MSO_ANCHOR.MIDDLE)


def option_card(slide, x, y, w, h, tag, text, *, size=15):
    # 오른쪽 여백(mr)은 정답 표시 ✔ 배지가 글자 위에 겹치지 않도록 비워 둔다
    sp = rect(slide, x, y, w, h, fill=WHITE, line=LINE,
              shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.12)
    card_text(sp, [(f"{tag})  {text}", {})], size=size, color=INK,
              ml=0.28, mr=0.72)
    return sp


def answer_panel(slide, x, y, w, h, answer_text, size=19):
    sp = rect(slide, x, y, w, h, fill=OK,
              shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.10)
    card_text(sp, [
        ("✔  정답", {'size': 14, 'color': WHITE, 'space_after': 4}),
        (answer_text, {'size': size, 'bold': True, 'color': WHITE,
                       'space_after': 0, 'line_spacing': 1.2}),
    ], ml=0.26, mr=0.20)
    return sp


def explain_panel(slide, x, y, w, h, explain_text):
    bg = rect(slide, x, y, w, h, fill=CARD, line=LINE,
              shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.07)
    bar = rect(slide, x, y + Inches(0.18), Inches(0.09), h - Inches(0.36), fill=GOLD)
    tx = textbox(slide, x + Inches(0.34), y + Inches(0.26),
                 w - Inches(0.62), h - Inches(0.52),
                 [("💡 해설", {'size': 13, 'bold': True, 'color': RGBColor(0xB0, 0x82, 0x00),
                               'space_after': 8}),
                  (explain_text, {'size': 14, 'color': INK, 'line_spacing': 1.35})],
                 anchor=MSO_ANCHOR.TOP)
    return [bg, bar, tx]


def check_badge(slide, x, y):
    sp = rect(slide, x, y, Inches(0.42), Inches(0.42), fill=OK,
              shape=MSO_SHAPE.OVAL)
    card_text(sp, "✔", size=15, bold=True, color=WHITE,
              align=PP_ALIGN.CENTER, ml=0.0, mr=0.0)
    return sp


# ---------------------------------------------------------------- 문항 데이터
RIGHT_X = Inches(8.15)
RIGHT_W = Inches(4.45)
LEFT_X  = Inches(0.75)
LEFT_W  = Inches(7.05)

QUESTIONS = [
    dict(
        no=1, kind="O / X 문제", accent=SCI, layout="tf",
        q="과학은 자연 현상이 일어나는 근본적인 원인인\n'Why(왜)'를 밝혀내기 위한 학문이다.",
        options=[("a", "True  ―  맞다"), ("b", "False  ―  아니다")],
        answer_idx=0,
        answer="a) True",
        explain="과학의 본질은 자연 세계의 원리와 법칙을 탐구하여 "
                "\"왜?\"라는 질문에 대한 답을 찾는 데 있습니다.",
    ),
    dict(
        no=2, kind="4지 선다", accent=TECH, layout="mc",
        q="다음 중 기술의 핵심 목적과 가장 거리가 먼 질문은?",
        options=[
            ("a", "어떻게 하면 더 빠르게 이동할 수 있을까?"),
            ("b", "어떤 방법을 써야 에너지를 효율적으로 저장할 수 있을까?"),
            ("c", "스마트폰의 통신 속도를 어떻게 더 높일 수 있을까?"),
            ("d", "우주는 처음에 어떻게 탄생하게 되었을까?"),
        ],
        answer_idx=3,
        answer="d) 우주는 처음에 어떻게\n     탄생하게 되었을까?",
        explain="d는 우주의 기원이라는 근본적인 원리를 탐구하는 '과학적 질문'입니다.\n"
                "a·b·c는 모두 문제를 해결하고 기능을 개선하는 "
                "\"어떻게(How)\"에 초점을 맞춘 기술적 질문입니다.",
    ),
    dict(
        no=3, kind="보기 고르기", accent=SCI, layout="boxed",
        q="과학과 기술에 대한 설명으로 옳은 것만을 <보기>에서 모두 고른 것은?",
        box=[
            "ㄱ. 과학은 지적 호기심을 충족하기 위한 탐구 활동이다.",
            "ㄴ. 기술은 인간의 필요와 욕구를 충족하기 위해\n     문제를 해결하는 과정이다.",
            "ㄷ. 과학적 지식이 발전해야만 기술적 진보가 이루어질 수 있으므로\n     과학이 기술보다 우월하다.",
            "ㄹ. 과학과 기술은 서로 영향을 주고받으며 발전하는\n     상호 보완적 관계이다.",
        ],
        options=[("a", "ㄱ, ㄴ"), ("b", "ㄴ, ㄹ"),
                 ("c", "ㄱ, ㄴ, ㄹ"), ("d", "ㄱ, ㄴ, ㄷ, ㄹ")],
        answer_idx=2,
        answer="c) ㄱ, ㄴ, ㄹ",
        explain="과학과 기술은 어느 하나가 우월한 것이 아니라 서로의 발전을 이끄는 "
                "상호 보완적 관계입니다. 따라서 ㄷ은 틀린 설명입니다.",
    ),
    dict(
        no=4, kind="4지 선다", accent=TECH, layout="mc2",
        q="'전기'를 다룰 때, 과학적 질문과 기술적 질문을 바르게 구분한 것은?",
        options=[
            ("a", "과학: 전구에 어떻게 불을 켤까?   /   기술: 전구는 왜 빛이 날까?"),
            ("b", "과학: 전압과 전류의 관계는 무엇일까?   /   기술: 더 밝은 LED 전등을 어떻게 만들까?"),
            ("c", "과학: 발전기를 어떻게 수리할까?   /   기술: 자기장은 왜 생길까?"),
            ("d", "과학: 효율적인 배터리를 어떻게 만들까?   /   기술: 리튬 이온은 어떻게 이동할까?"),
        ],
        answer_idx=1,
        answer="b)\n과학 – 전압과 전류의 관계는?\n기술 – 더 밝은 LED를 어떻게?",
        answer_size=15,
        explain="과학적 질문은 자연의 법칙(전압–전류의 관계)을 묻고, "
                "기술적 질문은 구체적인 문제 해결 방법(더 밝은 전등 제작)을 묻습니다.\n"
                "a·c·d는 과학과 기술이 서로 뒤바뀌어 있습니다.",
    ),
    dict(
        no=5, kind="O / X 문제", accent=TECH, layout="tf",
        q="기술이 과학보다 더 현실적이고 유용하기 때문에\n과학보다 더 가치 있는 학문이라고 말할 수 있다.",
        options=[("a", "True  ―  맞다"), ("b", "False  ―  아니다")],
        answer_idx=1,
        answer="b) False",
        explain="과학과 기술은 지향하는 목적이 다를 뿐, 어느 쪽이 더 가치 있다고 "
                "판단할 수 없습니다. 과학적 발견이 새로운 기술을 낳고, "
                "기술적 발전이 과학적 탐구 도구를 제공하며 함께 성장합니다.",
    ),
]


# ---------------------------------------------------------------- 슬라이드 생성
def build_title(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_bg(slide, NAVY)

    rect(slide, Emu(0), Emu(0), Inches(6.667), Inches(0.16), fill=SCI)
    rect(slide, Inches(6.667), Emu(0), Inches(6.667), Inches(0.16), fill=TECH)

    textbox(slide, Inches(1.1), Inches(1.55), Inches(11.0), Inches(0.5),
            "중학교 2학년 기술·가정  |  첫 시간 오프닝 퀴즈",
            size=16, color=RGBColor(0x9F, 0xB3, 0xD9), bold=True)

    textbox(slide, Inches(1.1), Inches(2.25), Inches(11.2), Inches(2.2),
            [("과학 vs 기술,", {'size': 58, 'bold': True, 'color': WHITE,
                                 'space_after': 6, 'line_spacing': 1.05}),
             ("무엇이 다를까?", {'size': 58, 'bold': True, 'color': GOLD,
                                  'line_spacing': 1.05})])

    rect(slide, Inches(1.1), Inches(4.75), Inches(1.7), Inches(0.09), fill=TECH)

    textbox(slide, Inches(1.1), Inches(5.1), Inches(11.0), Inches(0.8),
            [("과학은 \"왜(Why)\"를 묻고, 기술은 \"어떻게(How)\"를 묻습니다.",
              {'size': 20, 'color': WHITE, 'space_after': 6}),
             ("5문제 퀴즈로 그 차이를 직접 확인해 봅시다.",
              {'size': 17, 'color': RGBColor(0x9F, 0xB3, 0xD9)})])

    textbox(slide, Inches(1.1), Inches(6.7), Inches(11.0), Inches(0.4),
            "Enter를 누르면 정답과 해설이 하나씩 나타납니다.",
            size=13, color=RGBColor(0x6E, 0x7E, 0xA0))
    return slide


def build_warmup(prs):
    slide = new_slide(prs)
    add_topbar(slide, SCI)
    textbox(slide, Inches(0.75), Inches(0.5), Inches(11.8), Inches(0.7),
            "퀴즈 전에 30초만!  과학과 기술의 갈림길",
            size=28, bold=True, color=INK)
    textbox(slide, Inches(0.75), Inches(1.25), Inches(11.8), Inches(0.4),
            "같은 대상을 봐도 던지는 질문이 다릅니다.",
            size=15, color=SUB)

    # 과학 카드
    sci_card = rect(slide, Inches(0.75), Inches(1.95), Inches(5.85), Inches(3.55),
                    fill=SCI_BG, line=SCI, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                    radius=0.05, line_w=1.5)
    card_text(sci_card, [
        ("과학  SCIENCE", {'size': 15, 'bold': True, 'color': SCI, 'space_after': 10}),
        ("WHY?", {'size': 46, 'bold': True, 'color': SCI, 'space_after': 12}),
        ("자연 현상이 일어나는 원인과 법칙을 밝힌다", {'size': 17, 'color': INK, 'space_after': 14}),
        ("• 사과는 왜 아래로 떨어질까?", {'size': 15, 'color': INK, 'space_after': 6}),
        ("• 전압과 전류는 어떤 관계일까?", {'size': 15, 'color': INK, 'space_after': 6}),
        ("• 목표 : 지적 호기심의 충족", {'size': 15, 'bold': True, 'color': SCI}),
    ], anchor=MSO_ANCHOR.MIDDLE, ml=0.45, mr=0.35)

    # 기술 카드
    tech_card = rect(slide, Inches(6.9), Inches(1.95), Inches(5.7), Inches(3.55),
                     fill=TECH_BG, line=TECH, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                     radius=0.05, line_w=1.5)
    card_text(tech_card, [
        ("기술  TECHNOLOGY", {'size': 15, 'bold': True, 'color': TECH, 'space_after': 10}),
        ("HOW?", {'size': 46, 'bold': True, 'color': TECH, 'space_after': 12}),
        ("필요를 채우기 위해 문제를 해결한다", {'size': 17, 'color': INK, 'space_after': 14}),
        ("• 어떻게 하면 더 빨리 이동할까?", {'size': 15, 'color': INK, 'space_after': 6}),
        ("• 더 밝은 LED를 어떻게 만들까?", {'size': 15, 'color': INK, 'space_after': 6}),
        ("• 목표 : 인간의 필요와 욕구 충족", {'size': 15, 'bold': True, 'color': TECH}),
    ], anchor=MSO_ANCHOR.MIDDLE, ml=0.45, mr=0.35)

    bottom = rect(slide, Inches(0.75), Inches(5.75), Inches(11.85), Inches(0.95),
                  fill=NAVY, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.18)
    card_text(bottom, "둘은 우열 관계가 아니라, 서로를 밀어 주는 상호 보완 관계입니다.",
              size=19, bold=True, color=WHITE, align=PP_ALIGN.CENTER)

    textbox(slide, Inches(0.75), Inches(6.95), Inches(6.0), Inches(0.35),
            "Enter ▶ 과학  ▶ 기술  ▶ 핵심 정리", size=12, color=SUB)

    add_click_animations(slide, [[sci_card], [tech_card], [bottom]],
                         effect='fade', dur=400)
    return slide


def build_rules(prs):
    slide = new_slide(prs)
    add_topbar(slide, GOLD)
    textbox(slide, Inches(0.75), Inches(0.5), Inches(11.8), Inches(0.7),
            "퀴즈 진행 방법", size=28, bold=True, color=INK)
    textbox(slide, Inches(0.75), Inches(1.25), Inches(11.8), Inches(0.4),
            "정답은 말로 외치지 말고, 몸으로 먼저 표시해 주세요!",
            size=15, color=SUB)

    rules = [
        ("1", "O / X 문제", "맞으면 두 팔로 O,\n아니면 두 팔로 X를 만들기", SCI),
        ("2", "선택형 문제", "손가락 개수로 표시하기\na = 1개,  b = 2개\nc = 3개,  d = 4개", TECH),
        ("3", "정답 공개", "선생님이 Enter를 누르면\n정답 → 해설 순서로 나타납니다", OK),
    ]
    shapes = []
    x = Inches(0.75)
    for num, title, body, color in rules:
        card = rect(slide, x, Inches(2.0), Inches(3.85), Inches(3.5),
                    fill=WHITE, line=LINE, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                    radius=0.05)
        circle = rect(slide, x + Inches(0.35), Inches(2.4),
                      Inches(0.75), Inches(0.75), fill=color, shape=MSO_SHAPE.OVAL)
        card_text(circle, num, size=24, bold=True, color=WHITE,
                  align=PP_ALIGN.CENTER, ml=0.0, mr=0.0)
        tx = textbox(slide, x + Inches(0.35), Inches(3.4), Inches(3.15), Inches(1.8),
                     [(title, {'size': 20, 'bold': True, 'color': color, 'space_after': 10}),
                      (body, {'size': 15, 'color': INK, 'line_spacing': 1.35})])
        shapes.append([card, circle, tx])
        x += Inches(4.0)

    banner = rect(slide, Inches(0.75), Inches(5.85), Inches(11.85), Inches(0.85),
                  fill=NAVY, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.2)
    card_text(banner, "★ 5문제 중 4문제 이상 맞히면?  당신은 이미 '기술적 사고'를 하고 있습니다!",
              size=18, bold=True, color=GOLD, align=PP_ALIGN.CENTER)

    add_click_animations(slide, shapes + [[banner]], effect='fade', dur=350)
    return slide


def build_question(prs, q, total):
    slide = new_slide(prs)
    accent = q['accent']
    add_quiz_header(slide, q['no'], total, q['kind'], accent)

    # 질문
    textbox(slide, LEFT_X, Inches(1.32), Inches(11.85), Inches(1.0),
            q['q'], size=23, bold=True, color=INK, line_spacing=1.25)

    layout = q['layout']
    opt_shapes = []
    check_pos = None

    if layout == 'tf':
        y = Inches(2.75)
        h = Inches(1.05)
        for i, (tag, text) in enumerate(q['options']):
            sp = option_card(slide, LEFT_X, y, LEFT_W, h, tag, text, size=19)
            opt_shapes.append(sp)
            if i == q['answer_idx']:
                check_pos = (LEFT_X + LEFT_W - Inches(0.72), y + Inches(0.32))
            y += Inches(1.35)
        textbox(slide, LEFT_X, Inches(5.6), LEFT_W, Inches(0.9),
                "잠깐! 이 문장에서 핵심 단어는 무엇일까요?\n"
                "밑줄 그을 단어를 하나만 고른다면?",
                size=14, color=SUB, line_spacing=1.35)

    elif layout in ('mc', 'mc2'):
        y = Inches(2.55)
        h = Inches(0.95) if layout == 'mc2' else Inches(0.88)
        gap = Inches(1.10) if layout == 'mc2' else Inches(1.03)
        size = 14 if layout == 'mc2' else 15
        for i, (tag, text) in enumerate(q['options']):
            sp = option_card(slide, LEFT_X, y, LEFT_W, h, tag, text, size=size)
            opt_shapes.append(sp)
            if i == q['answer_idx']:
                check_pos = (LEFT_X + LEFT_W - Inches(0.62), y + h / 2 - Inches(0.21))
            y += gap

    elif layout == 'boxed':
        box = rect(slide, LEFT_X, Inches(2.22), LEFT_W, Inches(2.62),
                   fill=CARD, line=LINE, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                   radius=0.05)
        lines = [("< 보 기 >", {'size': 13, 'bold': True, 'color': SUB,
                                'align': PP_ALIGN.CENTER, 'space_after': 7})]
        for t in q['box']:
            lines.append((t, {'size': 13.5, 'color': INK, 'space_after': 5,
                              'line_spacing': 1.15}))
        card_text(box, lines, anchor=MSO_ANCHOR.MIDDLE, ml=0.32, mr=0.28)

        col_w = Inches(3.42)
        positions = [(LEFT_X, Inches(5.00)),
                     (LEFT_X + Inches(3.63), Inches(5.00)),
                     (LEFT_X, Inches(5.83)),
                     (LEFT_X + Inches(3.63), Inches(5.83))]
        for i, (tag, text) in enumerate(q['options']):
            x, y = positions[i]
            sp = option_card(slide, x, y, col_w, Inches(0.7), tag, text, size=16)
            opt_shapes.append(sp)
            if i == q['answer_idx']:
                check_pos = (x + col_w - Inches(0.6), y + Inches(0.14))

    # 정답 / 해설 (애니메이션 대상)
    ans = answer_panel(slide, RIGHT_X, Inches(2.45), RIGHT_W, Inches(1.60),
                       q['answer'], size=q.get('answer_size', 19))
    chk = check_badge(slide, *check_pos) if check_pos else None
    exp = explain_panel(slide, RIGHT_X, Inches(4.28), RIGHT_W, Inches(2.47),
                        q['explain'])

    add_enter_hint(slide)

    group1 = [ans] + ([chk] if chk else [])
    add_click_animations(slide, [group1, exp],
                         effect='fade', dur=400, stagger=150)
    return slide


def build_wrapup(prs):
    slide = new_slide(prs)
    add_topbar(slide, SCI)
    textbox(slide, Inches(0.75), Inches(0.5), Inches(11.8), Inches(0.7),
            "오늘의 결론 : 과학과 기술은 서로를 키운다",
            size=28, bold=True, color=INK)
    textbox(slide, Inches(0.75), Inches(1.25), Inches(11.8), Inches(0.4),
            "누가 더 위대한가가 아니라, 어떻게 맞물려 돌아가는가가 중요합니다.",
            size=15, color=SUB)

    # 순환 구조
    left = rect(slide, Inches(1.15), Inches(2.25), Inches(4.2), Inches(1.9),
                fill=SCI_BG, line=SCI, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                radius=0.06, line_w=1.5)
    card_text(left, [("과학", {'size': 30, 'bold': True, 'color': SCI, 'space_after': 6}),
                     ("자연의 원리를 밝혀\n새로운 지식을 준다", {'size': 15, 'color': INK,
                                                              'line_spacing': 1.3})],
              align=PP_ALIGN.CENTER)

    right = rect(slide, Inches(7.95), Inches(2.25), Inches(4.2), Inches(1.9),
                 fill=TECH_BG, line=TECH, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                 radius=0.06, line_w=1.5)
    card_text(right, [("기술", {'size': 30, 'bold': True, 'color': TECH, 'space_after': 6}),
                      ("문제를 해결하며\n더 좋은 탐구 도구를 준다", {'size': 15, 'color': INK,
                                                                'line_spacing': 1.3})],
              align=PP_ALIGN.CENTER)

    arrow1 = rect(slide, Inches(5.55), Inches(2.45), Inches(2.2), Inches(0.6),
                  fill=SCI, shape=MSO_SHAPE.RIGHT_ARROW)
    card_text(arrow1, "지식 제공", size=13, bold=True, color=WHITE,
              align=PP_ALIGN.CENTER, ml=0.0, mr=0.15)
    arrow2 = rect(slide, Inches(5.55), Inches(3.35), Inches(2.2), Inches(0.6),
                  fill=TECH, shape=MSO_SHAPE.LEFT_ARROW)
    card_text(arrow2, "도구 제공", size=13, bold=True, color=WHITE,
              align=PP_ALIGN.CENTER, ml=0.15, mr=0.0)

    keys = [
        ("과학 = WHY", "원인과 법칙을 밝히는 탐구", SCI),
        ("기술 = HOW", "필요를 채우는 문제 해결", TECH),
        ("관계 = 상호 보완", "우열이 아니라 협력", OK),
    ]
    key_shapes = []
    x = Inches(0.75)
    for title, body, color in keys:
        c = rect(slide, x, Inches(4.65), Inches(3.85), Inches(1.55),
                 fill=WHITE, line=color, shape=MSO_SHAPE.ROUNDED_RECTANGLE,
                 radius=0.06, line_w=1.5)
        card_text(c, [(title, {'size': 19, 'bold': True, 'color': color, 'space_after': 8}),
                      (body, {'size': 14, 'color': INK})],
                  align=PP_ALIGN.CENTER)
        key_shapes.append(c)
        x += Inches(4.0)

    last = textbox(slide, Inches(0.75), Inches(6.5), Inches(11.85), Inches(0.6),
                   "이번 학기 기술 수업의 질문은 하나입니다.  \"어떻게 하면 더 좋게 만들 수 있을까?\"",
                   size=18, bold=True, color=INK, align=PP_ALIGN.CENTER,
                   anchor=MSO_ANCHOR.MIDDLE)

    add_click_animations(slide,
                         [[left], [right], [arrow1, arrow2], key_shapes, [last]],
                         effect='fade', dur=400, stagger=120)
    return slide


def main():
    prs = Presentation()
    prs.slide_width = SW
    prs.slide_height = SH

    build_title(prs)
    build_warmup(prs)
    build_rules(prs)
    total = len(QUESTIONS)
    for q in QUESTIONS:
        build_question(prs, q, total)
    build_wrapup(prs)

    out = "과학과_기술의_차이_퀴즈_중2기술.pptx"
    prs.save(out)
    print(f"저장 완료: {out}  (슬라이드 {len(prs.slides._sldIdLst)}장)")


if __name__ == "__main__":
    main()
