# 성경주혜주석 프로젝트: 신규 세션 킥오프 프롬프트 (KICKOFF PROMPT)

> **안내**: 새 세션을 시작할 때 아래 내용 전체를 복사하여 첫 프롬프트로 입력하시면, 이전 세션의 모든 아키텍처와 합의된 결정 사항을 바탕으로 끊김 없이 바로 본 개발을 이어갈 수 있습니다.

---

```markdown
<USER_REQUEST>
우리는 '성경주혜주석' (Biblical Exegesis & Commentary Pastoral Workstation) 프로젝트를 진행 중이다.
현재 작업 디렉토리는 `C:\Users\USER\Desktop\성경주혜주석`이다.
루트의 `GEMINI.md`와 `.agents/rules/coding_standards.md`에 Antigravity CLI 런타임 프로젝트 스코프와 규칙이 정의되어 있으니 먼저 확인해라.

---

### [핵심 요구사항 및 합의된 결정 사항]
1. **타깃 사용자 및 성격**:
   - REDACTED 목사님의 성경 연구와 설교 준비 전용 (차후 타 목회자 확장형 모듈 구조).
   - **사중복음 등 특정 교파 신학 하드코딩 완전 배제**: 순수한 성경 텍스트 본문과 8대 대표 주석, 성경 전체의 교차 관주(Cross-References)에 집중할 것.

2. **요청 8종 주석 비교 시스템**:
   - 1) 옥스포드 원어성경대전 (제자원)
   - 2) 웨슬리 주석 (존 웨슬리)
   - 3) 호크마 종합주석
   - 4) 그랜드 종합주석 (설교 대지 중심)
   - 5) 카리스마 주석 (성령론/신유/은사)
   - 6) 매튜 헨리 주석 (청교도 경건 묵상)
   - 7) 베이커 성경배경주석 (고대 근동/로마 역사·고고학)
   - 8) ESV 성경해설주석 (최신 복음주의 구속사 강해)

3. **성경 관주(串珠, Cross-References) 및 인물 연쇄 관주(Chain-Ref)**:
   - **구절별 심층 관주**: 단순 구절 번호가 아니라, 짝을 이루는 **성구의 실제 한글 본문 전문(Full Text)**을 인라인 서랍 및 관주 탭에서 표시.
   - **인물 연쇄 관주 (Chain-Reference)**: '이삭(Isaac)', '아브라함', '모세' 등 특정 인물 등장 시 성경 전체(창세기~서신서)의 생애 성구 사슬망과 설교 포인트를 일괄 추출.
   - **원클릭 인용**: 관주 성구를 즉시 설교 대지 카드로 스크랩.

4. **목회 실무 2대 핵심 기능**:
   - **설교 스튜디오**: 3대지 카드 기반 드래그앤드롭 편집 및 주석/관주 원클릭 스크랩.
   - **강단 설교 프롬프터 모드**: 성구대 거치 전용 38pt 대형 고대비 폰트, 실시간 타이머, 무소음 75%/25% 터치 탭 페이징, 화면 꺼짐 방지.

5. **타깃 디바이스 & 기술 스택**:
   - Galaxy Z Fold 6 (접힘 1열 & 펼침 3패널 반응형), iPad 11인치, PC 데스크톱 지원.
   - **Flutter (Dart)** + **로컬 SQLite (Drift ORM + FTS5 trigram 0.03ms 고속 검색)**.
   - **GCP 연동**: Google Cloud Storage (8종 주석 DB 압축 배포) + Google Drive API (설교 원고 개인 드라이브 자동 동기화).

---

### [현재 프로젝트 빌드 완료 상태]
- `prototype/index.html` & `prototype/bible_data.js`: 8종 주석, 심층 구절 관주, 이삭 연쇄 관주, 강단 프롬프터가 100% 작동하는 실데이터 인터랙티브 프로토타입 완성 (로컬 포트 8080 서빙 가능).
- `scripts/data_pipeline/`: SQLite FTS5 로컬 DB 빌더(`build_bible_db.py`), DDL 스키마(`schema.py`), GCS Gzip 배포 패키징(`export_gcp.py`) 검증 완료.
- `lib/data/local/database_schema.drift`: Flutter Drift ORM 스키마 정의 완료.

---

### [오늘 세션에서 진행할 작업]
1. `GEMINI.md`와 `prototype/index.html`을 점검하고 현재 상태를 파악해라.
2. Flutter 네이티브 애플리케이션 프레임워크 뼈대를 세우거나, 목사님을 위한 실제 안드로이드(Z Fold 6) 및 크로스플랫폼(iPad/PC) 빌드 파이프라인으로 전환하여 실구현을 본격 진행하자.
</USER_REQUEST>
```
