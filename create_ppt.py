import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

def main():
    print("Generating updated PPTX presentation with 3 events & Unlimited Attempts clarification...")
    # Initialize Presentation
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette
    COLOR_CRIMSON = RGBColor(175, 19, 21)    # Brand Red (#af1315)
    COLOR_DARK_SLATE = RGBColor(30, 30, 30)  # Main Text
    COLOR_LIGHT_BG = RGBColor(248, 249, 250) # Light background
    COLOR_WHITE = RGBColor(255, 255, 255)
    COLOR_GRAY = RGBColor(128, 128, 128)
    COLOR_LIGHT_GRAY = RGBColor(220, 224, 230)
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
        # Add title
        txBox = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.733), Inches(0.8))
        tf = txBox.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title_text
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(26)
        p.font.bold = True
        p.font.color.rgb = COLOR_CRIMSON
        
        # Add horizontal line
        shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.2), Inches(11.733), Inches(0.03))
        shape.fill.solid()
        shape.fill.fore_color.rgb = COLOR_CRIMSON
        shape.line.color.rgb = COLOR_CRIMSON
        
        # Add footer
        footerBox = slide.shapes.add_textbox(Inches(0.8), Inches(7.0), Inches(5.0), Inches(0.3))
        ftf = footerBox.text_frame
        fp = ftf.paragraphs[0]
        fp.text = "Event Handle Hub 심판 운영 가이드  |  MRC Robotex South Korea"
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
    # SLIDE 1: Title Slide (Dark Red background)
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
    p.text = "Event Handle Hub 심판 운영 가이드"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = COLOR_WHITE
    p.space_after = Pt(10)

    p2 = tf.add_paragraph()
    p2.text = "라인팔로잉 · 향상된 라인팔로잉 · 랠리 (시도 횟수 무제한 대응 버전)"
    p2.font.name = 'Malgun Gothic'
    p2.font.size = Pt(20)
    p2.font.color.rgb = COLOR_GOLD
    p2.space_after = Pt(40)

    # Presenter info
    presBox = slide1.shapes.add_textbox(Inches(1.0), Inches(4.4), Inches(11.333), Inches(1.8))
    ptf = presBox.text_frame
    pp = ptf.paragraphs[0]
    pp.text = "• 대상: MRC Robotex South Korea 공식 심판진\n• 플랫폼: https://eventhandlehub.com/management/referee/\n• 발행: MRC Robotex South Korea 운영위원회"
    pp.font.name = 'Malgun Gothic'
    pp.font.size = Pt(14)
    pp.font.color.rgb = COLOR_WHITE
    pp.line_spacing = 1.3

    # ==========================================
    # SLIDE 2: Portal Overview
    # ==========================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_bg(slide2, COLOR_LIGHT_BG)
    add_header(slide2, "01. 심판 웹 포털(Referee Portal) 시스템 개요", "2")

    # Column 1 (Left Card)
    add_card(slide2, 0.8, 1.6, 5.6, 5.0)
    col1Box = slide2.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    c1_tf = col1Box.text_frame
    c1_tf.word_wrap = True

    p = c1_tf.paragraphs[0]
    p.text = "[ 접속 및 로그인 절차 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets1 = [
        "1. 웹 브라우저 주소창에 아래 주소를 입력하여 접속합니다.",
        "   👉 https://eventhandlehub.com/management/referee/",
        "2. 대회 운영본부로부터 사전 부여받은 심판 전용 이메일(Email)과 비밀번호(Password)를 입력하고 [Sign In] 버튼을 클릭합니다.",
        "3. 대시보드 로그인 후, 현재 자신이 배정받아 담당하고 있는 세부 종목을 선택합니다.",
        "4. 경기 부문(Age Group: U14 / U19) 및 단계(Phase: 예선 Qualifications / 본선 Finals)를 필터링하여 대상 팀 리스트를 확인합니다."
    ]
    for pt in bullets1:
        p = c1_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2 (Right Card)
    add_card(slide2, 6.9, 1.6, 5.6, 5.0)
    col2Box = slide2.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    c2_tf = col2Box.text_frame
    c2_tf.word_wrap = True

    p = c2_tf.paragraphs[0]
    p.text = "[ 심판 운영 기본 원칙 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets2 = [
        "• 실시간 스코어보드 자동 동기화",
        "  - 심판 대시보드에서 기록을 입력하는 즉시, 현장의 대형 전광판 및 공개 리더보드 웹페이지에 실시간으로 반영됩니다.",
        "• 정확한 참가팀 매칭 확인",
        "  - 로봇이 출발선에 정렬하면, 로봇에 부착된 [로봇 코드(Robot Code)]와 심판 페이지의 코드가 일치하는지 눈으로 먼저 대조해야 합니다.",
        "• 중복 및 대리 주행 원천 차단",
        "  - 이미 시도를 완료했거나 등록되지 않은 로봇의 무단 진입을 방지하기 위해 심판은 리스트 상의 진행 상태를 수시로 확인해야 합니다."
    ]
    for pt in bullets2:
        p = c2_tf.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # ==========================================
    # SLIDE 3: Line Follow Basic
    # ==========================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_bg(slide3, COLOR_LIGHT_BG)
    add_header(slide3, "02. 라인팔로잉 (Line Follow LEGO / Marathon) 시간 측정", "3")

    # Column 1 (Left Card)
    add_card(slide3, 0.8, 1.6, 5.6, 5.0)
    col3_1 = slide3.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    tf3_1 = col3_1.text_frame
    tf3_1.word_wrap = True

    p = tf3_1.paragraphs[0]
    p.text = "[ 일반 라인팔로잉 규칙 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_1 = [
        "• 코스 특징: 장애물이나 교차로가 없는 비교적 평탄한 검은색 라인 트랙을 주행합니다.",
        "• 주행 기회: 지정된 경기 시간 내에 **시도 횟수 제한 없음 (무제한 시도)**.",
        "• 기록 입력 및 시스템 구조:",
        "  - 심판은 참가팀이 시도할 때마다 계속 새 기록을 입력 및 등록할 수 있습니다.",
        "  - 시스템 스코어보드에는 무제한 시도 중 가장 좋은 **상위 3개의 베스트 기록**만 자동으로 추출되어 정렬됩니다.",
        "  - 각 칸은 1차/2차/3차가 아닌 '1st/2nd/3rd Best Attempt'를 뜻합니다.",
        "• 실패(DNF) 기준:",
        "  - 주행 중 로봇이 라인을 완전히 이탈하여 코스 복귀 불능이 되거나 3분의 제한 시간을 초과할 때 DNF 처리."
    ]
    for pt in bullets3_1:
        p = tf3_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # Column 2 (Right Card)
    add_card(slide3, 6.9, 1.6, 5.6, 5.0)
    col3_2 = slide3.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    tf3_2 = col3_2.text_frame
    tf3_2.word_wrap = True

    p = tf3_2.paragraphs[0]
    p.text = "[ 시간 제한 및 판정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets3_2 = [
        "• 주행 시간 제한 (Time Limit):",
        "  - 코스 완주를 위한 시간 제한은 **최대 3분**입니다. 시간 초과 시 DNF 처리합니다.",
        "• 총 시도 횟수 표출 (# Attempts):",
        "  - 공개 스코어보드의 `# Attempts` 컬럼을 통해 해당 팀이 실제로 시도한 전체 횟수(예: 8회, 12회 등)가 실시간 누적 카운트되어 반영됩니다.",
        "• 순위 결정 방식 (Ranking):",
        "  - 3개의 베스트 기록 중 **가장 빠른 기록(1st Best Attempt 최소 시간)**을 기준으로 랭킹이 배정됩니다.",
        "  - 1위 기록이 같으면 2번째 베스트(2nd Best) 기록을 대조합니다."
    ]
    for pt in bullets3_2:
        p = tf3_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 4: Enhanced Line Follow
    # ==========================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_bg(slide4, COLOR_LIGHT_BG)
    add_header(slide4, "03. 향상된 라인팔로잉 (Obstacle Race) 시간 측정", "4")

    # Column 1 (Left Card)
    add_card(slide4, 0.8, 1.6, 5.6, 5.0)
    col4_1 = slide4.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    tf4_1 = col4_1.text_frame
    tf4_1.word_wrap = True

    p = tf4_1.paragraphs[0]
    p.text = "[ 향상된 라인팔로잉 특징 및 측정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets4_1 = [
        "• 코스 특징: 단순 라인뿐만 아니라 주행 경로 상에 **각종 장애물(경사 언덕, 방해 블록, 끊어진 선 등)**이 포함되어 난이도가 높습니다.",
        "• 주행 기회: 동일하게 경기 시간 내에 **시도 횟수 제한 없음 (무제한 시도)**.",
        "• 스코어보드 표출 구조:",
        "  - 심판은 도전이 진행될 때마다 계속 기록을 등록합니다.",
        "  - 리더보드에는 전체 시도 중 **상위 3개의 최단 성공 기록**만 선별되어 `1st/2nd/3rd Best Attempt` 칸에 자동 표출됩니다.",
        "  - 총 도전 횟수는 `# Attempts` 컬럼에 합산 카운트됩니다."
    ]
    for pt in bullets4_1:
        p = tf4_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # Column 2 (Right Card)
    add_card(slide4, 6.9, 1.6, 5.6, 5.0)
    col4_2 = slide4.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    tf4_2 = col4_2.text_frame
    tf4_2.word_wrap = True

    p = tf4_2.paragraphs[0]
    p.text = "[ 순위 및 예외 판정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets4_2 = [
        "• 베스트 레코드 순위 방식:",
        "  - 3개의 베스트 기록 중 **가장 빠른 시간(최소치)**을 대표 기록으로 자동 계산해 리더보드에 정렬합니다.",
        "• 장애물 무효 및 DNF 판정:",
        "  - 장애물을 고의로 무단 우회하거나 경기장 밖으로 밀어내 훼손하는 경우, 혹은 3분의 제한 시간을 초과하면 DNF로 기록합니다.",
        "• 현장 심판 배치:",
        "  - 코스 내의 특정 장애물 부위가 무너질 수 있으므로 주심 외에 보조 심판을 배치해 장애물 복구 및 이탈 여부를 실시간으로 감시해야 합니다."
    ]
    for pt in bullets4_2:
        p = tf4_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 5: Rally
    # ==========================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_bg(slide5, COLOR_LIGHT_BG)
    add_header(slide5, "04. 랠리 (Rally) 시간 및 페널티(Penalty) 입력", "5")

    # Column 1 (Left Card)
    add_card(slide5, 0.8, 1.6, 5.6, 5.0)
    col5_1 = slide5.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    tf5_1 = col5_1.text_frame
    tf5_1.word_wrap = True

    p = tf5_1.paragraphs[0]
    p.text = "[ Rally 종목의 무제한 시도 규정 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_1 = [
        "• 주행 기회: 지정된 예선 시간 내에 **시도 횟수 제한 없이 무제한으로 도전**할 수 있습니다.",
        "• 스코어보드 이중 입력 및 베스트 표출:",
        "  - 각 도전마다 심판은 **주행 시간(Attempt Time)**과 **페널티(Penalty)**를 세트로 등록합니다.",
        "  - 시스템 리더보드는 전체 도전 기록 중 `주행시간 + 페널티(초 환산)` 합산 결과가 가장 좋은 **상위 3개의 최단 성공 기록**을 자동 정렬하여 `1st/2nd/3rd Best Attempt` 칸에 각각 표출합니다.",
        "  - 총 도전 횟수는 역시 `# Attempts` 컬럼에 누적되어 정수로 나타납니다."
    ]
    for pt in bullets5_1:
        p = tf5_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # Column 2 (Right Card)
    add_card(slide5, 6.9, 1.6, 5.6, 5.0)
    col5_2 = slide5.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    tf5_2 = col5_2.text_frame
    tf5_2.word_wrap = True

    p = tf5_2.paragraphs[0]
    p.text = "[ 최종 기록 산출 및 현장 요령 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets5_2 = [
        "• 최종 합산 기록 계산 공식:",
        "  - [최종 점수 = 주행 시간 + 페널티(초 환산)]",
        "  - 시스템이 자동으로 입력된 시간과 페널티를 더해 합산 스코어를 산출합니다.",
        "• 순위 결정 방식 (Ranking):",
        "  - 3개의 베스트 기록 중 최종 점수(시간+페널티)가 가장 낮은(가장 빠른 시간) 기록을 기준으로 팀별 순위를 자동 정렬합니다.",
        "• 현장 구두 선언 및 입력 규칙:",
        "  - 경기 중 로봇 수동 조작이나 이탈 등의 페널티 상황 발생 시 즉시 '페널티 1회!' 등을 즉각 선언하여 모두가 알게 하고, 주행 종료 후 대시보드의 해당 페널티 란에 정확하게 입력해야 합니다."
    ]
    for pt in bullets5_2:
        p = tf5_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(5)

    # ==========================================
    # SLIDE 6: Leaderboard
    # ==========================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_bg(slide6, COLOR_LIGHT_BG)
    add_header(slide6, "05. 실시간 스코어보드 연동 및 경기 상태 관리", "6")

    # Column 1 (Left Card)
    add_card(slide6, 0.8, 1.6, 5.6, 5.0)
    col6_1 = slide6.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    tf6_1 = col6_1.text_frame
    tf6_1.word_wrap = True

    p = tf6_1.paragraphs[0]
    p.text = "[ 실시간 리더보드 연동 안내 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets6_1 = [
        "• 실시간 스코어보드 주소 정보:",
        "  - 일반 라인팔로잉: eventhandlehub.com/scores/line-follow-lego",
        "  - 향상된 라인팔로잉: eventhandlehub.com/scores/line-follow-enhanced",
        "  - 랠리: eventhandlehub.com/scores/rally.php",
        "• 실시간 자동 새로고침(Auto Refresh):",
        "  - 리더보드는 AJAX 통신을 통해 5~15초 주기로 데이터베이스를 조회하여 화면을 리프레시합니다.",
        "  - 심판이 대시보드에서 등록/수정을 저장하는 순간 전광판 화면에 새로고침 없이 즉각 순위 변동이 표출됩니다."
    ]
    for pt in bullets6_1:
        p = tf6_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # Column 2 (Right Card)
    add_card(slide6, 6.9, 1.6, 5.6, 5.0)
    col6_2 = slide6.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    tf6_2 = col6_2.text_frame
    tf6_2.word_wrap = True

    p = tf6_2.paragraphs[0]
    p.text = "[ 경기 진행 상태 배지 (Status Badge) ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets6_2 = [
        "리더보드 상단 중앙의 배지는 경기 진행 현황을 표시하며 심판 대시보드와 동기화됩니다.",
        "• Not Started (시작 대기):",
        "  - 경기가 아직 개시되지 않은 대기 상태로 리더보드에 데이터가 표출되지 않습니다.",
        "• Ongoing / Live (경기 진행 중):",
        "  - 경기가 실시간으로 운영되고 있으며 기록 입력과 갱신이 진행되는 중인 활성 상태입니다.",
        "• Testing Closed / Closed (경기 종료):",
        "  - 경기 시간이 마감되어 해당 부문의 기록이 완전 동결된 상태입니다. 이후에는 심판 페이지에서도 수정이 잠깁니다."
    ]
    for pt in bullets6_2:
        p = tf6_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # ==========================================
    # SLIDE 7: Referee Guidelines
    # ==========================================
    slide7 = prs.slides.add_slide(blank_layout)
    set_bg(slide7, COLOR_LIGHT_BG)
    add_header(slide7, "06. 심판 주의사항 및 이의 제기 절차", "7")

    # Column 1 (Left Card)
    add_card(slide7, 0.8, 1.6, 5.6, 5.0)
    col7_1 = slide7.shapes.add_textbox(Inches(1.0), Inches(1.8), Inches(5.2), Inches(4.6))
    tf7_1 = col7_1.text_frame
    tf7_1.word_wrap = True

    p = tf7_1.paragraphs[0]
    p.text = "[ 심판 현장 행동 수칙 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_1 = [
        "• 기록 입력 시 3초 더블 체크:",
        "  - 시간과 벌점을 최종 [저장]하기 전, 태블릿 스크린 상의 참가자 팀명 및 로봇 코드가 물리적인 로봇과 매칭되는지 눈으로 다시 한 번 확인하십시오. 무제한 주행인 만큼 이전 팀 기록에 실수로 덮어쓰지 않도록 주의해야 합니다.",
        "• 부정 출발(False Start) 판정 규정:",
        "  - 심판의 공식 신호음 후 3초 안에 로봇이 자율 출발해야 합니다. 신호 전에 강제 기동하거나, 출발선 센서를 임의 차단하는 변칙 행위를 철저히 통제해야 합니다.",
        "• 사전 장비 점검:",
        "  - 매 시합 전 출발 게이트와 결승 게이트의 광학 타이머 센서가 제대로 정렬되어 오차가 없는지 파악해야 합니다."
    ]
    for pt in bullets7_1:
        p = tf7_1.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(6)

    # Column 2 (Right Card)
    add_card(slide7, 6.9, 1.6, 5.6, 5.0)
    col7_2 = slide7.shapes.add_textbox(Inches(7.1), Inches(1.8), Inches(5.2), Inches(4.6))
    tf7_2 = col7_2.text_frame
    tf7_2.word_wrap = True

    p = tf7_2.paragraphs[0]
    p.text = "[ 이의 제기 및 분쟁 해결 ]"
    p.font.name = 'Malgun Gothic'
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_CRIMSON
    p.space_after = Pt(15)

    bullets7_2 = [
        "• 수석 심판(Head Referee)의 최종 판정권:",
        "  - 경기장에서 발생하는 규칙 해석 관련 다툼, 센서 결함 등 특수 상황에 대한 최종 종결 및 유권해석 권한은 수석 심판이 행사합니다.",
        "• 이의 제기 제한 시점의 고지:",
        "  - 시간 오류나 오판에 대한 이의 제기는 반드시 **해당 시도(Run) 종료 후 경기장을 벗어나기 전 즉시** 이루어져야 합니다.",
        "  - 경기 라운드가 전부 끝나거나, 다른 조가 주행 중인 상황, 또는 폐막식 시점에서의 소급 제기는 접수 자체가 불가능함을 인지시키십시오."
    ]
    for pt in bullets7_2:
        p = tf7_2.add_paragraph()
        p.text = pt
        p.font.name = 'Malgun Gothic'
        p.font.size = Pt(11.5)
        p.font.color.rgb = COLOR_DARK_SLATE
        p.space_after = Pt(8)

    # ==========================================
    # SLIDE 8: Thank You Slide (Dark Red background)
    # ==========================================
    slide8 = prs.slides.add_slide(blank_layout)
    set_bg(slide8, COLOR_CRIMSON)

    # Decorative bottom gold strip
    shape = slide8.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.15), Inches(13.333), Inches(0.35))
    shape.fill.solid()
    shape.fill.fore_color.rgb = COLOR_GOLD
    shape.line.fill.background()

    # Center message
    thanksBox = slide8.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.333), Inches(3.0))
    ttf = thanksBox.text_frame
    ttf.word_wrap = True
    
    tp = ttf.paragraphs[0]
    tp.alignment = PP_ALIGN.CENTER
    tp.text = "공정하고 정확한 판정을 부탁드립니다."
    tp.font.name = 'Malgun Gothic'
    tp.font.size = Pt(36)
    tp.font.bold = True
    tp.font.color.rgb = COLOR_WHITE
    tp.space_after = Pt(15)

    tp2 = ttf.add_paragraph()
    tp2.alignment = PP_ALIGN.CENTER
    tp2.text = "성공적인 대회를 위해 협조해 주셔서 감사합니다."
    tp2.font.name = 'Malgun Gothic'
    tp2.font.size = Pt(20)
    tp2.font.color.rgb = COLOR_GOLD
    tp2.space_after = Pt(30)

    tp3 = ttf.add_paragraph()
    tp3.alignment = PP_ALIGN.CENTER
    tp3.text = "MRC Robotex South Korea 운영위원회"
    tp3.font.name = 'Malgun Gothic'
    tp3.font.size = Pt(14)
    tp3.font.color.rgb = COLOR_WHITE

    # Save presentation
    filename = "Referee_Guide_EventHandleHub_v3.pptx"
    prs.save(filename)
    print(f"Presentation successfully saved as '{filename}'!")

if __name__ == "__main__":
    main()
