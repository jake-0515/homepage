import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def main():
    print("Generating LEGO Referee Training Guide PPTX...")
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette (Premium & professional matching ARCH / Robotex brand)
    COLOR_CRIMSON = RGBColor(205, 18, 57)    # Robotex Red (#cd1239)
    COLOR_BLUE = RGBColor(38, 115, 190)      # ARCH/Robotex Blue
    COLOR_DARK_SLATE = RGBColor(33, 37, 41)  # Main Text
    COLOR_LIGHT_BG = RGBColor(248, 249, 250) # Slide Background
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
        # Top color block for section indicator
        ind = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.4), Inches(0.15), Inches(0.5))
        ind.fill.solid()
        ind.fill.fore_color.rgb = COLOR_BLUE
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
        fp.text = "LEGO® 라인팔로잉 & 장애물 경주 심판 교육자료  |  ARCH 국제로봇교육협회 x robotex"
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
    # SLIDE 1: Title Slide (Dark Blue background)
    # ==========================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_bg(slide1, COLOR_BLUE)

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
    p.text = "LEGO® 라인팔로잉 & 장애물 경주"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = COLOR_WHITE
    p.space_after = Pt(10)

    p2 = tf.add_paragraph()
    p2.text = "대회 규정 기반 심판 교육 및 판정 가이드 (Beginner Guide)"
    p2.font.name = 'Malgun Gothic'
    p2.font.size = Pt(20)
    p2.font.color.rgb = COLOR_GOLD
    p2.space_after = Pt(40)

    # Presenter info
    presBox = slide1.shapes.add_textbox(Inches(1.0), Inches(4.4), Inches(11.333), Inches(1.8))
    ptf = presBox.text_frame
    pp = ptf.paragraphs[0]
    pp.text = "• 주관: ARCH 국제로봇교육협회\n• 협력: robotex Korea International  |  MRC (Minoan Robotsports Competition)\n• 대상: 대회 공식 심사위원 및 심판진"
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

    # Use 2 Columns for Index Items
    add_card(slide2, 0.8, 1.5, 5.6, 5.0)
    col1Box = slide2.shapes.add_textbox(Inches(1.1), Inches(1.8), Inches(5.0), Inches(4.4))
    c1_tf = col1Box.text_frame
    c1_tf.word_wrap = True
    p = c1_tf.paragraphs[0]
    p.text = "Part 1. 대회 개요 및 참가 규정"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets2_1 = [
        "1. 소개 (경기 목적 및 진행 개요)",
        "2. 팀 / 멘토 규정 (인원 및 대기구역 제한)",
        "3. 로봇 인스펙션 절차 (1차 및 직전 2차 검사)",
        "4. 경기장 사양 (선 규격, 곡률 및 교차로 룰)"
    ]
    for pt in bullets2_1:
        p = c1_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(12)

    add_card(slide2, 6.9, 1.5, 5.6, 5.0)
    col2Box = slide2.shapes.add_textbox(Inches(7.2), Inches(1.8), Inches(5.0), Inches(4.4))
    c2_tf = col2Box.text_frame
    c2_tf.word_wrap = True
    p = c2_tf.paragraphs[0]
    p.text = "Part 2. 경기 규칙 및 판정 가이드"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets2_2 = [
        "5. 로봇 사양 및 부품 제한 (레고 규격)",
        "6. 장애물 경주(Obstacle) 전용 장애물 3종 규정",
        "7. 경기 진행 및 시작 규정 (준비 및 출발 조건)",
        "8. 실격 및 실패(DNF) 판정 기준 (실전 체크)",
        "9. 순위 결정 및 스코어보드 입력 (무제한 시도 대응)"
    ]
    for pt in bullets2_2:
        p = c2_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(10)

    # ==========================================
    # SLIDE 3: Introduction & Teams (소개 및 팀 규정)
    # ==========================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_bg(slide3, COLOR_LIGHT_BG)
    add_header(slide3, "1. 소개 및 팀/멘토 규정 (Introduction & Teams)", "3")

    # Column 1: 소개 (Left Card)
    add_card(slide3, 0.8, 1.5, 5.6, 5.0)
    col3_1 = slide3.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf3_1 = col3_1.text_frame
    tf3_1.word_wrap = True

    p = tf3_1.paragraphs[0]
    p.text = "[ 1. 소개 - 대회의 목적 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_1 = [
        "• 경기 목표: 자율 주행 로봇이 흰색 필드 위에 인쇄된 검은색 선을 자율적으로 따라가며 주행합니다.",
        "• 제한 시간: 시도당 최대 제한 시간은 **2분 이내**입니다.",
        "• 기록 완주 방식: 출발선 센서부터 도착선 센서 통과까지의 주행 시간을 측정하여, 가장 짧은 완주 기록을 세운 로봇 순서로 순위가 결정됩니다."
    ]
    for pt in bullets3_1:
        p = tf3_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2: 팀 / 멘토 규정 (Right Card)
    add_card(slide3, 6.9, 1.5, 5.6, 5.0)
    col3_2 = slide3.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf3_2 = col3_2.text_frame
    tf3_2.word_wrap = True

    p = tf3_2.paragraphs[0]
    p.text = "[ 2. 팀 및 멘토 규정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_2 = [
        "• 팀 구성: 1~3명으로 구성된 팀 단위로 참가 (개인 단독 출전 불가).",
        "• 테크니션 (1명 지정 필수):",
        "  - 각 팀은 최대 1명의 테크니션을 지정하며, **지정된 테크니션만 경기장 및 대기 구역에 입장 가능**합니다.",
        "  - 나머지 팀원은 관람/대기 구역에 대기해야 하며, 경기장 주변을 배회하는 경우 **실격 처리**합니다.",
        "  - 시도마다 테크니션을 다르게 변경 가능(팀원 참여 권장).",
        "• 연령대: U14 초등부 (초6 이하) / U19 중고등부 (고3 이하).",
        "• 멘토 요건: 만 20세 이상의 성인이어야 합니다.",
        "• 로봇 공유 금지: 팀은 오직 1대의 로봇만 사용해야 하며, 다른 팀과 로봇을 절대 공유할 수 없습니다."
    ]
    for pt in bullets3_2:
        p = tf3_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 4: Robot Specifications (로봇 규격 및 요건)
    # ==========================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_bg(slide4, COLOR_LIGHT_BG)
    add_header(slide4, "2. 로봇 사양 및 부품 요건 (Robot Specifications)", "4")

    # Column 1 (Left Card)
    add_card(slide4, 0.8, 1.5, 5.6, 5.0)
    col4_1 = slide4.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf4_1 = col4_1.text_frame
    tf4_1.word_wrap = True

    p = tf4_1.paragraphs[0]
    p.text = "[ 로봇 규격 및 동작 요건 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets4_1 = [
        "• 자율 주행: 로봇은 주행 중 외부 개입 없이 완전히 자율적으로 구동해야 합니다. (원격 조종 확인 시 실격)",
        "• 물리 규격 규정:",
        "  - **최대 크기: 25 x 25 x 25cm 이내** (허용 오차 ±2mm)",
        "  - **최대 무게: 1.0kg 이하**",
        "  - 측정 상자(25x25x25cm) 내부에 걸림 없이 완전히 들어가야 함.",
        "• 시작 및 정지 버튼: 로봇 자체에 직관적인 시작/정지 물리 버튼이 존재해야 합니다.",
        "• 광학 센서 호환 구조 (필수):",
        "  - 경기장의 시간 측정 게이트 광선 센서 동작을 방해하지 않도록, **로봇 측면 약 3cm 높이에서 빛을 완벽히 차단할 수 있는 물리 구조(바디/차체)**로 설계되어야 합니다."
    ]
    for pt in bullets4_1:
        p = tf4_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # Column 2 (Right Card)
    add_card(slide4, 6.9, 1.5, 5.6, 5.0)
    col4_2 = slide4.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf4_2 = col4_2.text_frame
    tf4_2.word_wrap = True

    p = tf4_2.paragraphs[0]
    p.text = "[ LEGO® 부품 사용 요건 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets4_2 = [
        "• 레고 그룹 공식 제품군 허브 및 컨트롤러만 사용 가능.",
        "  - 예: Spike Prime, EV3, Robot Inventor 등. (단, 케이블류는 타사 제품 사용 허용)",
        "• 부품 수량 상한선:",
        "  - **컨트롤러: 최대 1개** (배터리 내장 포함)",
        "  - **모터: 최대 4개**",
        "  - **센서: 최대 4개**",
        "• 금지 부품 및 브랜드:",
        "  - HiTechnic® 또는 Mindsensors 제품 사용 불가 (케이블 제외)",
        "  - 풀백 모터 및 개조된 가공 레고 부품 사용 불가",
        "  - 공압 시스템(Pneumatics) 사용 금지",
        "  - 마찰력을 높이기 위한 접착제(Glue) 도포 사용 금지",
        "• 배터리 룰: 정품 LEGO 배터리만 가능. AA 배터리는 동작 전원용으로만 인정하며, 무게추 등의 기타 용도로 사용은 금지됩니다."
    ]
    for pt in bullets4_2:
        p = tf4_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(4)

    # ==========================================
    # SLIDE 5: Inspection & Arena (검사 및 경기장)
    # ==========================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_bg(slide5, COLOR_LIGHT_BG)
    add_header(slide5, "3. 로봇 검사 및 경기장 규정 (Inspection & Arena)", "5")

    # Column 1 (Left Card)
    add_card(slide5, 0.8, 1.5, 5.6, 5.0)
    col5_1 = slide5.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf5_1 = col5_1.text_frame
    tf5_1.word_wrap = True

    p = tf5_1.paragraphs[0]
    p.text = "[ 로봇 인스펙션 (Inspection) ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_1 = [
        "• 1차 공식 인스펙션:",
        "  - 대회 주최 측이 지정한 시간 및 장소에서 필수로 진행합니다.",
        "  - 규격(25x25x25cm), 무게(1kg 이하), 금지 부품 및 LEGO 정품 여부를 전수 검사합니다. 통과하지 못하면 본 경기 출전이 불가합니다.",
        "• 미검사 시 즉시 실격: 정해진 검사를 생략한 팀은 자동 실격 처리합니다.",
        "• 2차 경기 직전 인스펙션:",
        "  - **각 경기 주행 시도 직전**, 대기열의 보조 심판이 규격 및 금지 행동 준수 여부를 간략히 재검사합니다."
    ]
    for pt in bullets5_1:
        p = tf5_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2 (Right Card)
    add_card(slide5, 6.9, 1.5, 5.6, 5.0)
    col5_2 = slide5.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf5_2 = col5_2.text_frame
    tf5_2.word_wrap = True

    p = tf5_2.paragraphs[0]
    p.text = "[ 경기장 및 트랙 상세 규격 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_2 = [
        "• 트랙 비공개 원칙: 경기 당일까지 전체 트랙 레이아웃은 비공개로 유지됩니다. (자율적인 알고리즘 주행 유도)",
        "• 맵 물리 환경:",
        "  - 바닥은 흰색의 유연한 소재(플렉스 맵 등)이며 크기는 3~30㎡입니다.",
        "  - 트랙 선은 **검은색이며 폭은 2cm**입니다.",
        "  - 곡선 구간의 최소 곡률 반지름은 10cm입니다.",
        "• 교차로 주행 규칙 (중요 판정 포인트):",
        "  - 로봇은 교차로 진입 시 **무조건 직진** 경로를 고수하여 계속 검은 선을 추적해야 합니다.",
        "  - 경로 선택 권한 없이 직진해야 하며, 라인을 잃어버리거나 다른 가로방향 경로로 휘어 들어가선 안 됩니다."
    ]
    for pt in bullets5_2:
        p = tf5_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 6: Obstacles (장애물 경주 전용 장애물 3종)
    # ==========================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_bg(slide6, COLOR_LIGHT_BG)
    add_header(slide6, "4. 장애물 경주(Obstacle Race) 전용 장애물 규정", "6")

    # Column 1 (Left Card)
    add_card(slide6, 0.8, 1.5, 5.6, 5.0)
    col6_1 = slide6.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf6_1 = col6_1.text_frame
    tf6_1.word_wrap = True

    p = tf6_1.paragraphs[0]
    p.text = "[ 3대 주요 장애물 규정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets6_1 = [
        "장애물 경주 트랙에는 3가지 종류의 장애물 중 **최소 2~3개**가 무작위로 선택되어 배치됩니다. (동일 장애물 중복 배치 가능)",
        "1. 선 위의 벽 또는 장애물",
        "  - 최대 크기 25 x 15 x 10cm인 직육면체 장애물이 라인 상에 놓입니다.",
        "  - 로봇은 장애물을 감지 후 우회 주행하며, **우회 개시 후 30cm 이내에 다시 검은 선에 복귀**해야 합니다. (우회 중 충돌은 허용)",
        "2. 그네 (Swing)",
        "  - 로봇은 그네를 **우회할 수 없으며 무조건 통과**해야 합니다.",
        "  - 규격: 길이 최소 50cm, 폭 최소 30cm, 중심 높이 최대 8cm."
    ]
    for pt in bullets6_1:
        p = tf6_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(10.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # Column 2 (Right Card)
    add_card(slide6, 6.9, 1.5, 5.6, 5.0)
    col6_2 = slide6.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf6_2 = col6_2.text_frame
    tf6_2.word_wrap = True

    p = tf6_2.paragraphs[0]
    p.text = "[ 산 장애물 및 배치 규칙 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets6_2 = [
        "3. 산 (Mountain)",
        "  - 측면 이등변삼각형 모양의 고정형 정적 언덕 장애물입니다.",
        "  - 규격: 최대 높이 15cm, 삼각형 빗변 최소 30cm, 폭 최소 30cm.",
        "  - 로봇은 산을 **우회할 수 없으며 무조건 기어오르거나 넘어가야(또는 점프)** 합니다.",
        "• 공통 주행 요건:",
        "  - 그네와 산 장애물은 통과 즉시 우회가 차단되므로 반드시 직접 돌파해야만 주행 성공으로 간주됩니다.",
        "  - 모든 장애물 돌파 직후에는 최소 20cm 이상의 직선 검은색 선이 배치되어 다시 정상 라인 트래킹으로 이어집니다."
    ]
    for pt in bullets6_2:
        p = tf6_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 7: Match Rules (경기 규칙 및 시작 절차)
    # ==========================================
    slide7 = prs.slides.add_slide(blank_layout)
    set_bg(slide7, COLOR_LIGHT_BG)
    add_header(slide7, "5. 경기 규칙 및 주행 진행 절차 (Match Rules)", "7")

    # Column 1 (Left Card)
    add_card(slide7, 0.8, 1.5, 5.6, 5.0)
    col7_1 = slide7.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf7_1 = col7_1.text_frame
    tf7_1.word_wrap = True

    p = tf7_1.paragraphs[0]
    p.text = "[ 준비 및 출발 정렬 규칙 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_1 = [
        "• 로봇 출발 정렬 위치 (필수 점검):",
        "  - 테크니션은 로봇을 출발선 시간 측정 센서(게이트)로부터 **최소 30cm 뒤에 이격 배치**해야 합니다.",
        "  - 이는 테크니션의 손 움직임이나 신체가 광학 측정 센서에 감지되어 계측 오류가 발생하는 것을 사전에 막기 위함입니다.",
        "• 주행 시작 요령:",
        "  1. 심판이 준비를 확인하고 공식 신호(호루라기 소리)를 줍니다.",
        "  2. 신호 직후 테크니션이 로봇의 시작 버튼을 클릭합니다.",
        "  3. 로봇이 앞으로 주행하며 시간 측정 센서를 차단하고 통과하는 그 순간부터 자동으로 타이머가 시작됩니다."
    ]
    for pt in bullets7_1:
        p = tf7_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # Column 2 (Right Card)
    add_card(slide7, 6.9, 1.5, 5.6, 5.0)
    col7_2 = slide7.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf7_2 = col7_2.text_frame
    tf7_2.word_wrap = True

    p = tf7_2.paragraphs[0]
    p.text = "[ 출발 제한 시간 및 경기 운영 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_2 = [
        "• 5초 이내 출발 룰:",
        "  - 로봇은 심판의 신호음 후 **5초 이내에 자율 출발**해야 합니다.",
        "  - 기기 오작동 등으로 출발하지 못한 경우, 심판의 재량 하에 1회에 한하여 재출발(재시도) 기회를 허용합니다. (2회 연속 실패 시 기록 0점 처리)",
        "• 대회 진행 및 시간제 운영 (대기열 방식):",
        "  - 전체 대회 시간은 **총 3시간**입니다.",
        "  - 시도 횟수에는 제한이 없는 **무제한 시도 기회**입니다.",
        "  - 테크니션은 자기 차례가 되면 1회 시도를 주행하고, 결과에 관계없이 즉시 체크아웃한 뒤 다시 대기열에 체크인하여 순서를 기다려야 합니다."
    ]
    for pt in bullets7_2:
        p = tf7_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 8: Prohibited Actions & Disqualification (실격/금지행동)
    # ==========================================
    slide8 = prs.slides.add_slide(blank_layout)
    set_bg(slide8, COLOR_LIGHT_BG)
    add_header(slide8, "6. 판정 기준: 실격 및 주행 실패(DNF) 기준", "8")

    # Column 1 (Left Card)
    add_card(slide8, 0.8, 1.5, 5.6, 5.0)
    col8_1 = slide8.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf8_1 = col8_1.text_frame
    tf8_1.word_wrap = True

    p = tf8_1.paragraphs[0]
    p.text = "[ 주행 실패 (DNF/기록 0점) 기준 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets8_1 = [
        "아래 5가지 중 하나라도 해당하면 심판은 즉시 주행을 중단시키고 DNF(시간 0점) 처리합니다.",
        "1. **제한 시간 2분 초과:** 주행 시간이 2분을 넘는 순간 심판은 호루라기를 불어 경기를 중단시킵니다.",
        "2. **라인 완전 이탈:** 로봇 수직 상공에서 내려다보았을 때, 차체 및 센서 등 로봇 전체가 검은 선을 완전히 벗어난 상태가 되면 실패입니다.",
        "3. **역주행 발생:** 지정된 주행 방향과 반대로 가로질러 역방향 주행하는 것은 라인 이탈로 간주해 탈락입니다.",
        "4. **작동 정지:** 기어 꼬임, 배터리 부족 등으로 어떠한 이유든 로봇이 더 이상 움직이지 못하고 멈춘 경우.",
        "5. **차체 파손:** 주행 중 로봇 부품이나 파편이 이탈되거나 깨지는 경우."
    ]
    for pt in bullets8_1:
        p = tf8_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(10)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(4)

    # Column 2 (Right Card)
    add_card(slide8, 6.9, 1.5, 5.6, 5.0)
    col8_2 = slide8.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf8_2 = col8_2.text_frame
    tf8_2.word_wrap = True

    p = tf8_2.paragraphs[0]
    p.text = "[ 팀 실격 (Disqualified) 기준 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_BLUE
    p.space_after = Pt(15)

    bullets8_2 = [
        "실격된 팀은 즉시 경기장을 퇴장하며, 이전의 모든 주행 기록이 소급하여 무효 처리됩니다.",
        "• 외부 원격 제어 적발:",
        "  - 경기 진행 중 블루투스, 와이파이, 적외선 리모컨 등으로 로봇을 무단 제어하거나 연결해 조작하는 행위.",
        "• 비신사적 행위 저지:",
        "  - 테크니션이 경기 대기열 새치기, 심판의 판정에 불응하여 도발, 언어/신체적 공격 및 욕설 등을 가하는 경우.",
        "• 금지 도구 및 개조 파츠 사용 적발:",
        "  - 바퀴 접착 물질 칠하기, A4용지(80g)를 타이어에 붙여 2초 이상 들어 올릴 정도로 끈적이는 타이어 사용.",
        "  - 공압 피스톤, 가스 분사, 풀백 모터, 가공 부품 사용 적발 시."
    ]
    for pt in bullets8_2:
        p = tf8_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(10.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 9: Ranking & Scoreboard (순위 및 스코어 등록)
    # ==========================================
    slide9 = prs.slides.add_slide(blank_layout)
    set_bg(slide9, COLOR_LIGHT_BG)
    add_header(slide9, "7. 순위 결정 방식 및 스코어보드 연동", "9")

    # Column 1 (Left Card)
    add_card(slide9, 0.8, 1.5, 5.6, 5.0)
    col9_1 = slide9.shapes.add_textbox(Inches(1.0), Inches(1.7), Inches(5.2), Inches(4.6))
    tf9_1 = col9_1.text_frame
    tf9_1.word_wrap = True

    p = tf9_1.paragraphs[0]
    p.text = "[ 순위 산출 공식 규정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets9_1 = [
        "• 베스트 기록 기준 정렬:",
        "  - 무제한 주행 시도 중 **가장 빠른 완주 기록(최소 시간)**이 팀의 최종 대표 공식 기록이 됩니다.",
        "• 동점자 처리 우선권 규칙 (중요):",
        "  - 완주 베스트 스코어가 1/100초 단위까지 완전히 일치하는 동일 기록 팀이 존재할 경우:",
        "  - **[팀 내 최연장 구성원의 연령이 더 어린 팀]**에게 최종 순위 우선권을 제공합니다.",
        "• 장애물 경주(Obstacle) 4강 토너먼트:",
        "  - 3시간 예선 리그가 끝난 후, 상위 4개 팀이 선별되어 최종 결선 토너먼트를 펼칩니다. (대진: 1위 vs 4위, 2위 vs 3위)"
    ]
    for pt in bullets9_1:
        p = tf9_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(7)

    # Column 2 (Right Card)
    add_card(slide9, 6.9, 1.5, 5.6, 5.0)
    col9_2 = slide9.shapes.add_textbox(Inches(7.1), Inches(1.7), Inches(5.2), Inches(4.6))
    tf9_2 = col9_2.text_frame
    tf9_2.word_wrap = True

    p = tf9_2.paragraphs[0]
    p.text = "[ Event Handle Hub 스코어 등록 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets9_2 = [
        "• 실시간 스코어 연동 구조:",
        "  - 심판은 현장에서 등록된 시도 시간을 심판 페이지(`eventhandlehub.com/management/referee/`)에 계속 입력합니다.",
        "  - 스코어보드는 AJAX 통신을 통해 5~15초 주기로 자동 새로고침됩니다. 입력 즉시 랭킹 순위가 정렬되어 전광판에 표출됩니다.",
        "• 무제한 시도 및 Top 3 기록 필터링:",
        "  - 참가팀이 시도한 모든 기록은 누적 카운트되어 `# Attempts`에 표출되며, 스코어보드에는 오직 가장 기록이 우수한 **상위 3개의 베스트 기록**(`1st/2nd/3rd Best Attempt`)만 자동 갱신 표출됩니다."
    ]
    for pt in bullets9_2:
        p = tf9_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 10: Ending Slide (Dark Blue background)
    # ==========================================
    slide10 = prs.slides.add_slide(blank_layout)
    set_bg(slide10, COLOR_BLUE)

    # Decorative bottom gold strip
    shape = slide10.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.15), Inches(13.333), Inches(0.35))
    shape.fill.solid()
    shape.fill.fore_color.rgb = COLOR_GOLD
    shape.line.fill.background()

    # Center message
    thanksBox = slide10.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.333), Inches(3.0))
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
    filename = "LEGO_Referee_Training_Guide.pptx"
    prs.save(filename)
    print(f"Presentation successfully saved as '{filename}'!")

if __name__ == "__main__":
    main()
