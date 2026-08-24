import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def main():
    print("Generating LEGO Rally Referee Training Guide PPTX...")
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette (Deep Crimson & Slate Blue & Gold)
    COLOR_CRIMSON = RGBColor(205, 18, 57)    # Robotex Red (#cd1239)
    COLOR_BLUE = RGBColor(38, 115, 190)      # ARCH/Robotex Blue
    COLOR_DARK_SLATE = RGBColor(33, 37, 41)  # Main Text
    COLOR_LIGHT_BG = RGBColor(248, 249, 250) # Widescreen light background
    COLOR_WHITE = RGBColor(255, 255, 255)
    COLOR_GRAY = RGBColor(128, 128, 128)
    COLOR_LIGHT_GRAY = RGBColor(230, 235, 240)
    COLOR_GOLD = RGBColor(255, 193, 7)       # Accent Gold
    
    # Blank layout
    blank_layout = prs.slide_layouts[6]

    # Helper to set slide background
    def set_bg(slide, color):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    # Helper to add standard header
    def add_header(slide, title_text, slide_num_str):
        # Top color block for section indicator (Crimson for Rally)
        ind = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.4), Inches(0.15), Inches(0.5))
        ind.fill.solid()
        ind.fill.fore_color.rgb = COLOR_CRIMSON
        ind.line.fill.background()
        
        # Add title
        txBox = slide.shapes.add_textbox(Inches(1.1), Inches(0.3), Inches(11.4), Inches(0.8))
        tf = txBox.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title_text
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(24)
        p.font.bold = True
        p.font.color.rgb = COLOR_DARK_SLATE
        
        # Add horizontal line
        shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.0), Inches(11.733), Inches(0.02))
        shape.fill.solid()
        shape.fill.fore_color.rgb = COLOR_LIGHT_GRAY
        shape.line.fill.background()
        
        # Add footer
        footerBox = slide.shapes.add_textbox(Inches(0.8), Inches(7.0), Inches(8.0), Inches(0.3))
        ftf = footerBox.text_frame
        fp = ftf.paragraphs[0]
        fp.text = "LEGO® 랠리(Rally) 종목 심판 교육자료  |  ARCH 국제로봇교육협회 x robotex"
        fp.font.name = 'Malgun Gothic'
        fp.font.size = Pt(9.5)
        fp.font.color.rgb = COLOR_GRAY
        
        # Add slide number
        numBox = slide.shapes.add_textbox(Inches(11.5), Inches(7.0), Inches(1.0), Inches(0.3))
        ntf = numBox.text_frame
        np = ntf.paragraphs[0]
        np.alignment = PP_ALIGN.RIGHT
        np.text = slide_num_str
        np.font.name = 'Arial'
        np.font.size = Pt(10)
        np.font.color.rgb = COLOR_GRAY

    # Helper to add card-like shapes for clean visual containment
    def add_card(slide, x, y, cx, cy, bg_color=COLOR_WHITE, border_color=COLOR_LIGHT_GRAY):
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(cx), Inches(cy))
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        if border_color:
            card.line.color.rgb = border_color
            card.line.width = Pt(1.5)
        else:
            card.line.fill.background()
        return card

    # ==========================================
    # SLIDE 1: Title Slide (Dark Crimson background)
    # ==========================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_bg(slide1, COLOR_CRIMSON)

    # Decorative bottom gold strip
    shape = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.15), Inches(13.333), Inches(0.35))
    shape.fill.solid()
    shape.fill.fore_color.rgb = COLOR_GOLD
    shape.line.fill.background()

    # Title text box
    titleBox = slide1.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(11.333), Inches(2.2))
    tf = titleBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "LEGO® 랠리 (Rally) 부문"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = COLOR_WHITE
    p.space_after = Pt(10)

    p2 = tf.add_paragraph()
    p2.text = "대회 공식 규정 기반 심판 교육 및 실전 판정 가이드"
    p2.font.name = 'Malgun Gothic'
    p2.font.size = Pt(20)
    p2.font.color.rgb = COLOR_GOLD
    p2.space_after = Pt(40)

    # Presenter info
    presBox = slide1.shapes.add_textbox(Inches(1.0), Inches(4.4), Inches(11.333), Inches(1.8))
    ptf = presBox.text_frame
    pp = ptf.paragraphs[0]
    pp.text = "• 주관: ARCH 국제로봇교육협회\n• 협력: robotex Korea International  |  MRC (Minoan Robotsports Competition)\n• 대상: 랠리 부문 담당 심사위원 및 심판진"
    pp.font.name = 'Malgun Gothic'
    pp.font.size = Pt(14)
    pp.font.color.rgb = COLOR_WHITE
    pp.line_spacing = 1.3

    # ==========================================
    # SLIDE 2: Index (목차)
    # ==========================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_bg(slide2, COLOR_LIGHT_BG)
    add_header(slide2, "대회 심판 교육 목차 (Index)", "2")

    # Column 1 (Left Card)
    add_card(slide2, 0.8, 1.5, 5.6, 5.0)
    col1Box = slide2.shapes.add_textbox(Inches(1.1), Inches(1.8), Inches(5.0), Inches(4.4))
    c1_tf = col1Box.text_frame
    c1_tf.word_wrap = True
    p = c1_tf.paragraphs[0]
    p.text = "Part 1. 대회 개요 및 로봇 규정"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets2_1 = [
        "1. 소개 (주행 목표 및 디자인 콘셉트)",
        "2. 팀원 및 멘토 규정 (테크니션 제한 및 교사 배치)",
        "3. 로봇 사양 및 제작 요건 (규격 및 센서 조건)",
        "4. 로봇 인스펙션 규정 (코딩 질문 & 20% 페널티)",
        "5. 트랙 사양 (10m 주행로 + 5m 제동 구간)"
    ]
    for pt in bullets2_1:
        p = c1_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(10)

    # Column 2 (Right Card)
    add_card(slide2, 6.9, 1.5, 5.6, 5.0)
    col2Box = slide2.shapes.add_textbox(Inches(7.2), Inches(1.8), Inches(5.0), Inches(4.4))
    c2_tf = col2Box.text_frame
    c2_tf.word_wrap = True
    p = c2_tf.paragraphs[0]
    p.text = "Part 2. 경기 규칙 및 판정 가이드"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets2_2 = [
        "6. 경기 진행 및 시작 규정 (깃발 출발 인식)",
        "7. 실전 판정: 제동 실패 (1.3배 가산 페널티)",
        "8. 판정 기준: 실격 및 주행 실패(DNF) 기준",
        "9. 허용 및 금지 행동 규정 (바퀴 점검 및 개조)",
        "10. 순위 결정 및 동점자 룰 (재경기 및 수정 시간)"
    ]
    for pt in bullets2_2:
        p = c2_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(10)

    # ==========================================
    # SLIDE 3: Introduction & Teams (소개 및 팀 구성)
    # ==========================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_bg(slide3, COLOR_LIGHT_BG)
    add_header(slide3, "1. 소개 및 참가자 규정 (Introduction & Teams)", "3")

    # Left Column
    add_card(slide3, 0.8, 1.5, 5.6, 5.0)
    col3_1 = slide3.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf3_1 = col3_1.text_frame
    tf3_1.word_wrap = True

    p = tf3_1.paragraphs[0]
    p.text = "[ 1. 소개 - 주행 목표와 콘셉트 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_1 = [
        "• 경기 목표: 자율 주행 로봇 차량이 10미터의 직선 트랙 구간을 가능한 한 짧은 시간 내에 안전하게 돌파합니다.",
        "• 경주차 스타일 콘셉트 (중요):",
        "  - 본 대회는 실제 레이싱 자동차 스타일 디자인을 지향합니다.",
        "  - 로봇 차량은 실제 랠리용 경주차와 외형적으로 최대한 유사하게 구현되어야 합니다.",
        "• 연령대: U14 초등부 (초6 이하) / U19 중고등부 (고3 이하)."
    ]
    for pt in bullets3_1:
        p = tf3_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Right Column
    add_card(slide3, 6.9, 1.5, 5.6, 5.0)
    col3_2 = slide3.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf3_2 = col3_2.text_frame
    tf3_2.word_wrap = True

    p = tf3_2.paragraphs[0]
    p.text = "[ 2. 팀원 및 멘토 규정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_2 = [
        "• 팀 구성: 1~3인으로 구성된 팀 단위 참가 (단독 개인 참여 불가).",
        "• 테크니션 (1명 지정 필수):",
        "  - 테크니션으로 등록된 1명만 경기장 및 대기 구역 입장이 가능합니다.",
        "  - 타 팀원은 지정 구역 외 이탈 배회 시 **팀 전체 실격** 처리합니다.",
        "  - 시도마다 테크니션 교체 가능 (의무 사항은 아님).",
        "• 멘토 요건: 만 20세 이상 성인.",
        "  - 안전 및 질서 유지를 위해 **참가팀 3개당 최소 1명의 보조 멘토**를 지정 배치해야 합니다.",
        "• 로봇 수량: 팀당 1대의 로봇만 허용 (경기 중 교체 및 공유 금지).",
        "  - 주행 중 치명적 고장 시 심판 승인 하에 컨트롤러와 모터만 교체 가능."
    ]
    for pt in bullets3_2:
        p = tf3_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 4: Robot Specifications (로봇 제원)
    # ==========================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_bg(slide4, COLOR_LIGHT_BG)
    add_header(slide4, "2. 로봇 제원 및 부품 제한 (Robot Specifications)", "4")

    # Column 1
    add_card(slide4, 0.8, 1.5, 5.6, 5.0)
    col4_1 = slide4.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf4_1 = col4_1.text_frame
    tf4_1.word_wrap = True

    p = tf4_1.paragraphs[0]
    p.text = "[ 로봇 규격 및 필수 제원 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets4_1 = [
        "• 자율 주행: 로봇은 원격 제어 없이 자율적으로 기동해야 합니다.",
        "• 최대 허용 크기 (대형 규격 대응):",
        "  - **길이 500mm x 너비 300mm x 높이 300mm 이하**",
        "  - (검증용 50x30x30cm 상자에 걸림 없이 자연스럽게 들어가야 함. 오차 ±2mm)",
        "• 필수 장치 요건:",
        "  - 기동 시작/정지 버튼이 로봇에 장착되어 있어야 합니다.",
        "  - **전면부 거리 센서가 반드시 부착**되어 있어야 합니다. (출발선 깃발 감지 및 정지 제어용)"
    ]
    for pt in bullets4_1:
        p = tf4_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(7)

    # Column 2
    add_card(slide4, 6.9, 1.5, 5.6, 5.0)
    col4_2 = slide4.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf4_2 = col4_2.text_frame
    tf4_2.word_wrap = True

    p = tf4_2.paragraphs[0]
    p.text = "[ 부품 제한 및 금지 요건 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets4_2 = [
        "• 레고 그룹 공식 정품 허브 또는 컨트롤러만 기동용으로 사용 가능.",
        "• 허용 한계: **컨트롤러 1개, 모터 4개, 센서 4개 이하**.",
        "• 금지 부품 및 장치 (철저 확인):",
        "  - 공압 부품(Pneumatics) 및 풀백 모터(태엽 구동 등) 일체 금지.",
        "  - 가스를 이용한 순간 속도 증가 장치 금지.",
        "  - 스프링, 고무줄 등 비정상적인 방법으로 속도를 가속시키는 부품 금지. (오직 공학적 설계와 프로그래밍으로 속도 극대화)",
        "• 배터리 규정: 레고 정품 배터리(충전식 권장)만 가능하며, 개조 배터리나 무게추 용도의 배터리 부착은 금지합니다."
    ]
    for pt in bullets4_2:
        p = tf4_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 5: Inspection (로봇 인스펙션 및 20% 페널티)
    # ==========================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_bg(slide5, COLOR_LIGHT_BG)
    add_header(slide5, "3. 로봇 인스펙션 및 코딩 이해도 검증 규칙", "5")

    # Column 1
    add_card(slide5, 0.8, 1.5, 5.6, 5.0)
    col5_1 = slide5.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf5_1 = col5_1.text_frame
    tf5_1.word_wrap = True

    p = tf5_1.paragraphs[0]
    p.text = "[ 1차 공식 인스펙션 및 면담 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_1 = [
        "대회 당일 주최 측이 정한 구역에서 사전 전수 검사를 실행합니다.",
        "• 프로그램(코드) 이해도 질문 및 면담:",
        "  - 참가팀은 **반드시 코드가 열려 있는 노트북을 지참**하여 검사관(심판) 앞에 정렬해야 합니다.",
        "  - 심판은 로봇 기동 코드의 원리 및 알고리즘에 대한 직접적인 주요 질문을 던져 이해도를 확인합니다.",
        "• 시간 미참석 시 자동 실격 처리:",
        "  - 정해진 로봇 인스펙션 시간에 참가하지 않는 경우 대회 참가가 제한됩니다."
    ]
    for pt in bullets5_1:
        p = tf5_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2
    add_card(slide5, 6.9, 1.5, 5.6, 5.0)
    col5_2 = slide5.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf5_2 = col5_2.text_frame
    tf5_2.word_wrap = True

    p = tf5_2.paragraphs[0]
    p.text = "[ 코드 이해 부족 가산 페널티 (20%) ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_2 = [
        "심판진이 코드 이해도 면담 중 가장 주의해야 할 실무 룰입니다.",
        "• **프로그램 이해도 미달 판정:**",
        "  - 타인이 대리 작성한 코드를 사용하는 것을 걸러내기 위한 검증 절차입니다.",
        "  - 면담 결과 참가팀이 작성한 코드의 핵심 로직이나 작동법을 전혀 대답하지 못하고 이해하지 못한 경우, 심판은 해당 사실을 기록지에 기재합니다.",
        "• **시간 20% 가산 페널티 부여:**",
        "  - 이 판정을 받은 팀은 대회 중 기록되는 **모든 주행 결과 시간에 20%(1.2배)의 시간 가산 페널티**가 추가됩니다.",
        "  - 예: 주행 시간이 8.00초인 경우, 가산 후 기록은 9.60초가 됩니다."
    ]
    for pt in bullets5_2:
        p = tf5_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 6: Track Specifications (트랙 상세 구조)
    # ==========================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_bg(slide6, COLOR_LIGHT_BG)
    add_header(slide6, "4. 경기장 및 트랙 구성 사양 (Track)", "6")

    # Column 1
    add_card(slide6, 0.8, 1.5, 5.6, 5.0)
    col6_1 = slide6.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf6_1 = col6_1.text_frame
    tf6_1.word_wrap = True

    p = tf6_1.paragraphs[0]
    p.text = "[ 트랙 물리 사양 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets6_1 = [
        "• 트랙 재질: 흰색 인쇄용 방수천 재질 바닥 적용.",
        "• 트랙 크기: **길이 10m x 너비 90cm**.",
        "• 중앙 유도선: 5cm 두께의 검은색 중앙선 배치.",
        "  - 단, 중앙 유도선 활용은 프로그램 선택사항(중앙선을 따라 달리거나, 벽 센서 기동을 하거나 무관).",
        "• 탈선 방지 보호벽 설치:",
        "  - 좌우에 **높이 6cm의 나무 재질 보호 벽**이 견고하게 조립되어 차량의 트랙 탈선을 예방하고 센서 감지를 도웁니다."
    ]
    for pt in bullets6_1:
        p = tf6_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2
    add_card(slide6, 6.9, 1.5, 5.6, 5.0)
    col6_2 = slide6.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf6_2 = col6_2.text_frame
    tf6_2.word_wrap = True

    p = tf6_2.paragraphs[0]
    p.text = "[ 제동 구간 및 2차 동시 경주 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets6_2 = [
        "• 가로 검은 선 (시작/끝):",
        "  - 시작 및 끝 지점에 2~5cm 두께의 횡단선 존재. 로봇은 끝 지점을 지나 완주하고 제동 구역으로 진입해야 합니다.",
        "• **5m 제동 구간 (중요):**",
        "  - 10m 도착선 뒤편에는 **속도를 줄이기 위한 5m 제동로**가 설치되어 있으며, 끝단에는 부드러운 보호 장벽이 배치됩니다.",
        "• 동시 레이스 개시:",
        "  - 2대 이상의 로봇이 개별 평행 트랙에서 동시 주행하며 기록을 경합합니다."
    ]
    for pt in bullets6_2:
        p = tf6_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 7: Match & Start (경기 진행 및 출발 규칙)
    # ==========================================
    slide7 = prs.slides.add_slide(blank_layout)
    set_bg(slide7, COLOR_LIGHT_BG)
    add_header(slide7, "5. 경기 진행 및 깃발 인식 출발 절차", "7")

    # Column 1
    add_card(slide7, 0.8, 1.5, 5.6, 5.0)
    col7_1 = slide7.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf7_1 = col7_1.text_frame
    tf7_1.word_wrap = True

    p = tf7_1.paragraphs[0]
    p.text = "[ 출발 정렬 및 깃발 대기 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_1 = [
        "• 대기 정렬 위치:",
        "  - 로봇 차량을 출발선 뒤 가로 검은 선 뒤에 정확히 위치시킵니다.",
        "• 프로그램 대기 상태 (중요):",
        "  - 로봇은 전면의 검은색 깃발이 올라가는 움직임을 감지하여 출발하도록 프로그래밍되어 있어야 합니다.",
        "  - 테크니션은 **'깃발 인식을 대기하는 상태(Wait for flag)'**로 프로그램을 사전에 가동해 둔 상태여야 합니다."
    ]
    for pt in bullets7_1:
        p = tf7_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(10)

    # Column 2
    add_card(slide7, 6.9, 1.5, 5.6, 5.0)
    col7_2 = slide7.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf7_2 = col7_2.text_frame
    tf7_2.word_wrap = True

    p = tf7_2.paragraphs[0]
    p.text = "[ 출발 진행 및 시간 계측 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_2 = [
        "• 심판 출발 신호 방식:",
        "  1. 심판은 '3, 2, 1, 출발!' 구령을 외치며 스타터 장치의 검은색 깃발을 수동 또는 장치로 들어 올립니다.",
        "  2. 로봇은 이 깃발 동작을 자율 센서로 인식해 스스로 전진 기동을 시작해야 합니다.",
        "• 시간 계측 개시 시점:",
        "  - 시간은 **심판이 깃발을 올린 바로 그 순간부터 자동 시작**됩니다.",
        "• 5초 이내 출발 의무 및 재시도:",
        "  - 깃발 기동 후 5초 이내에 자율 출발해야 하며, 오동작 시 첫 시도에 한하여 1회의 재출발 기회를 부여합니다."
    ]
    for pt in bullets7_2:
        p = tf7_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 8: Braking Penalty & Failures (제동 실패 및 DNF)
    # ==========================================
    slide8 = prs.slides.add_slide(blank_layout)
    set_bg(slide8, COLOR_LIGHT_BG)
    add_header(slide8, "6. 제동 실패 패널티(1.3배) 및 주행 실패(DNF) 기준", "8")

    # Column 1
    add_card(slide8, 0.8, 1.5, 5.6, 5.0)
    col8_1 = slide8.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf8_1 = col8_1.text_frame
    tf8_1.word_wrap = True

    p = tf8_1.paragraphs[0]
    p.text = "[ 완주 후 5m 제동 실패 (1.3배) ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets8_1 = [
        "랠리 차량의 과도한 질주로 인한 파손 및 사고를 방지하기 위한 제동 제어 규정입니다.",
        "• 완주 성공 요건:",
        "  - 로봇 차량 전체가 10m 도착선을 완전히 통과해야 합니다.",
        "• **제동 실패 페널티 판정:**",
        "  - 완주 후 로봇이 **5m 제동 구간 내에 완전히 감속하여 정지하지 못하고, 제동 구간 맨 끝단 보호 벽에 충돌**하는 경우.",
        "• **1.3배 가산 시간 부여:**",
        "  - 제동 실패 확인 시, 해당 주행 시도 결과 기록에 **1.3배의 시간 페널티**를 곱합니다.",
        "  - 예: 7.00초로 결승선을 통과했으나 제동구간 이탈 충돌 시 최종 점수는 $7.00 \times 1.3 = 9.10$초가 됩니다."
    ]
    for pt in bullets8_1:
        p = tf8_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # Column 2
    add_card(slide8, 6.9, 1.5, 5.6, 5.0)
    col8_2 = slide8.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf8_2 = col8_2.text_frame
    tf8_2.word_wrap = True

    p = tf8_2.paragraphs[0]
    p.text = "[ 주행 실패 (DNF/기록 0점) 기준 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets8_2 = [
        "주행 도중 아래의 경우가 발생하면 완주 실패(기록 0초)로 처리합니다.",
        "1. **주행 중 탈선 및 이탈:** 차량이 코스 밖으로 이탈하여 탈선하는 경우.",
        "2. **주행 중 보호벽 충돌 (중요):**",
        "  - 완주 전 주행 도중 측면 벽에 충돌하여 주행이 차단되거나 이탈하는 경우. (완주 전 충돌은 실패, 완주 후 5m 끝 보호벽 충돌은 1.3배 페널티로 상이하므로 철저히 구분 요망)",
        "3. **기기 정지:** 주행 중 구동을 완전히 멈춘 경우.",
        "4. **차체 파손:** 주행 중 충돌로 파편이나 부품이 깨지거나 떨어져 나간 경우.",
        "5. **120초 제한 시간 초과:** 주행 소요 시간이 120초(2분)를 경과한 경우 DNF 처리."
    ]
    for pt in bullets8_2:
        p = tf8_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(10.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(4)

    # ==========================================
    # SLIDE 9: Prohibited Actions & Disqualification (금지사항)
    # ==========================================
    slide9 = prs.slides.add_slide(blank_layout)
    set_bg(slide9, COLOR_LIGHT_BG)
    add_header(slide9, "7. 판정 기준: 실격 및 금지 사항", "9")

    # Column 1
    add_card(slide9, 0.8, 1.5, 5.6, 5.0)
    col9_1 = slide9.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf9_1 = col9_1.text_frame
    tf9_1.word_wrap = True

    p = tf9_1.paragraphs[0]
    p.text = "[ 팀 실격 (Disqualified) 처리 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets9_1 = [
        "실격 팀은 즉시 퇴장 조치되며, 대회 결과에서 완전히 제외됩니다.",
        "• 외부 원격 제어 적발:",
        "  - 컴퓨터, 휴대폰, 적외선 리모컨, 블루투스, 와이파이 등으로 주행 상태의 로봇을 조종하는 행위.",
        "• 비신사적 행위 저지:",
        "  - 대기열 새치기, 심판의 판정에 불응 및 도발, 폭언/욕설/위협 행위.",
        "• 규격 부적합 수정 거부:",
        "  - 크기, 무게, 배터리 등 규격 위반 사항에 대한 심판의 수정 권고를 거부하고 불응하는 경우."
    ]
    for pt in bullets9_1:
        p = tf9_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(7)

    # Column 2
    add_card(slide9, 6.9, 1.5, 5.6, 5.0)
    col9_2 = slide9.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf9_2 = col9_2.text_frame
    tf9_2.word_wrap = True

    p = tf9_2.paragraphs[0]
    p.text = "[ 제작/기동 금지 사항 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets9_2 = [
        "• 타이어 끈적임 검사:",
        "  - 바퀴가 A4 용지(80g)를 2초 이상 붙잡아 들어 올릴 수 있으면 사용 금지 (접착제, 마찰 증가용 화학제 사용 금지).",
        "  - 바퀴 세척은 **젖은 천, 세정제, 종이**로만 청소 가능.",
        "• 외부 장치 금지:",
        "  - 자석, 진공 펌프 등을 이용해 인위적으로 접지력을 높이는 다운포스 장치 부착 금지.",
        "• 주행 중 자율 확장 변형 금지 (차체 고정 구조 필수).",
        "• 공압 피스톤 부품 및 풀백 모터 사용 금지."
    ]
    for pt in bullets9_2:
        p = tf9_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 10: Ranking & Awards (순위 결정 및 시상)
    # ==========================================
    slide10 = prs.slides.add_slide(blank_layout)
    set_bg(slide10, COLOR_LIGHT_BG)
    add_header(slide10, "8. 순위 결정 및 결선 토너먼트 규정", "10")

    # Column 1
    add_card(slide10, 0.8, 1.5, 5.6, 5.0)
    col10_1 = slide10.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf10_1 = col10_1.text_frame
    tf10_1.word_wrap = True

    p = tf10_1.paragraphs[0]
    p.text = "[ 순위 산정 및 동점자 룰 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets10_1 = [
        "• 베스트 기록 랭킹:",
        "  - 3시간 예선 시간 동안 무제한 도전으로 기록된 완주 결과 중 **가장 빠른 시간(최단 시간)**을 기준으로 순위를 매깁니다.",
        "• **랠리 전용 동점자 타이 브레이크 (중요):**",
        "  - 예선 완주 기록이 완전히 동일한 경우, **즉각 현장 재경기**를 치릅니다.",
        "  - 재경기 결과조차 같으면, **10분간의 코드/로봇 수정 시간**을 각 팀에 제공한 뒤 최종 재도전(데스매치) 주행을 하여 순위를 가립니다."
    ]
    for pt in bullets10_1:
        p = tf10_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2
    add_card(slide10, 6.9, 1.5, 5.6, 5.0)
    col10_2 = slide10.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf10_2 = col10_2.text_frame
    tf10_2.word_wrap = True

    p = tf10_2.paragraphs[0]
    p.text = "[ 예선 리그 및 결선 토너먼트 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets10_2 = [
        "• 예선 리그 순위 확정:",
        "  - 4강 결선에 진출하지 못한 팀들은 예선 3시간 동안 달린 최단 시간 기록을 최종 공식 기록으로 정하여 순위를 매깁니다.",
        "• **4강 결선 토너먼트 (1, 2, 3위 수상자 선정):**",
        "  - 예선 기록 순위에 따라 상위 4개 팀이 선발됩니다.",
        "  - 토너먼트 주행부터는 **예선 기록과 완전히 무관하게, 결선 주행의 토너먼트 맞대결 승패**로만 1, 2, 3위 최종 순위와 수상자를 발표합니다."
    ]
    for pt in bullets10_2:
        p = tf10_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 11: Ending Slide (Dark Crimson background)
    # ==========================================
    slide11 = prs.slides.add_slide(blank_layout)
    set_bg(slide11, COLOR_CRIMSON)

    # Decorative bottom gold strip
    shape = slide11.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.15), Inches(13.333), Inches(0.35))
    shape.fill.solid()
    shape.fill.fore_color.rgb = COLOR_GOLD
    shape.line.fill.background()

    # Center message
    thanksBox = slide11.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.333), Inches(3.0))
    ttf = thanksBox.text_frame
    ttf.word_wrap = True
    
    tp = ttf.paragraphs[0]
    tp.alignment = PP_ALIGN.CENTER
    tp.text = "Q & A 및 질의응답"
    tp.font.name = 'Malgun Gothic'
    tp.font.size = Pt(36)
    tp.font.bold = True
    tp.font.color.rgb = COLOR_WHITE
    tp.space_after = Pt(15)

    tp2 = ttf.add_paragraph()
    tp2.alignment = PP_ALIGN.CENTER
    tp2.text = "공정하고 정확한 판정으로 참가팀의 노력이 빛나도록 함께해 주십시오."
    tp2.font.name = 'Malgun Gothic'
    tp2.font.size = Pt(18)
    tp2.font.color.rgb = COLOR_GOLD
    tp2.space_after = Pt(30)

    tp3 = ttf.add_paragraph()
    tp3.alignment = PP_ALIGN.CENTER
    tp3.text = "ARCH 국제로봇교육협회  |  robotex Korea  |  MRC"
    tp3.font.name = 'Malgun Gothic'
    tp3.font.size = Pt(14)
    tp3.font.color.rgb = COLOR_WHITE

    # Save presentation
    filename = "LEGO_Rally_Referee_Training_Guide.pptx"
    prs.save(filename)
    print(f"Presentation successfully saved as '{filename}'!")

if __name__ == "__main__":
    main()
