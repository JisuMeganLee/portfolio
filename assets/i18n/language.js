(() => {
"use strict";
const dictionary={
  "본문 바로가기": "Skip to content",
  "메뉴": "Menu",
  "이지수": "Jisu Lee",
  "고객의 업무와 데이터에서 문제를 찾고, 적합한 AI 기술을 검증해 실제 운영 환경에서 작동하는 시스템을 개발합니다. 도메인 특화 Agent와 RAG, 기업 업무 자동화를 설계하고 개선해 왔습니다.": "I identify problems in business workflows and data, evaluate suitable AI technologies, and build systems for real-world use. My experience spans domain-specific agents, RAG, and enterprise automation.",
  "프로젝트 보기": "View projects",
  "경력 보기": "Experience",
  "문제를 정의하고,": "Define the problem.",
  "시스템으로 해결합니다.": "Build the system.",
  "실제 업무와 사용자 환경에서 구현한 AI 프로젝트입니다. 기술 선택의 이유, 직접 기여한 범위와 확인된 결과를 함께 정리했습니다.": "AI projects built for real business and user needs, with a focus on engineering decisions, my contributions, and outcomes.",
  "ENTERPRISE AI · 2026.04–현재": "ENTERPRISE AI · Apr 2026–Present",
  "실무 프로젝트": "Professional project",
  "인보이스 문서 인식": "Invoice document recognition",
  "파이프라인 최적화": "pipeline optimization",
  "룩셈부르크 철도청의 프랑스어 인보이스 PDF를 XML로 변환하는 과정에서 처리 지연과 복잡한 추출 의존성을 개선했습니다.": "Reduced processing delays and extraction dependencies in a French-language railway invoice PDF-to-XML workflow in Luxembourg.",
  "기여": "Contribution",
  "기술 비교 평가, OCR 교체안 제안·적용, 좌표 기반 표 복원 및 출력 검증": "Technology benchmarking, OCR replacement, coordinate-based table reconstruction, and output validation",
  "기존": "Before",
  "개선": "After",
  "동일 로컬 환경에서 인보이스 테스트 샘플들의 전체 처리시간 평균 비교": "Average end-to-end processing time across invoice test samples in the same local environment",
  "출시·운영 경험": "Launched & operated",
  "법률 AI Agent": "Legal AI Agent",
  "법령·판례 검색과 근거 기반 답변, DOCX 문서 초안 생성을 연결한 도메인 특화 AI 서비스입니다.": "A domain-specific AI service integrating statute and case-law retrieval, grounded answers, and DOCX draft generation.",
  "기획·개발, Hybrid Retrieval, 질의 라우팅, 평가·폴백, API 및 문서 생성 통합": "Planning and development, hybrid retrieval, query routing, evaluation, fallbacks, API and document generation integration",
  "실제 서비스 화면 · https://zeliai.com/": "Live product screenshot · https://zeliai.com/",
  "정책 기반 AI 고객지원 챗봇": "Policy-based AI Support Chatbot",
  "정형 질문부터 정책 문서 검색, 생성형 응답, 상담원 연결까지 단계별로 처리하는 고객지원 시스템입니다.": "A customer support system that handles routine questions, policy retrieval, generative responses, and human escalation in stages.",
  "5단계 응답 구조, 8종 문서 파싱, 한국어 검색, 서비스 연동 및 운영 모니터링": "Five-stage response routing, eight document formats, Korean-language retrieval, service integration, and operational monitoring",
  "앞 단계에서 해결된 질문은 LLM 호출 생략": "Skip LLM calls when earlier stages resolve the request.",
  "PERSONAL PROJECT · 2026.11–현재": "PERSONAL PROJECT · Nov 2026–Present",
  "출시 전 검증": "Pre-launch validation",
  "Crumb — AI 데이터 구조화": "Crumb — AI data structuring",
  "및 검수 서비스": "and review system",
  "흩어진 디저트 팝업 정보를 정규화하고 원문 검수와 승인 절차를 거친 데이터만 앱에 공개하는 서비스입니다.": "A service that normalizes scattered dessert pop-up information and publishes only data that has been reviewed and approved.",
  "데이터 추출·검증, 관리자 승인, API, DB, iOS 앱 개발·배포": "Data extraction and validation, admin approval, API and database integration, iOS app development and deployment",
  "승인 전 정보의 공개를 차단하는 구조": "Unapproved information is kept private.",
  "산업과 기술을 연결한 경험.": "Connecting industry and technology.",
  "고객의 요구사항과 실제 시스템의 제약을 이해하며 AI를 구현해왔습니다.": "I build AI solutions with an understanding of customer requirements and real system constraints.",
  "2026.04 — 현재": "Apr 2026 — Present",
  "㈜데이터디자인엔지니어링": "Data Design Engineering",
  "AI Engineer · 주임연구원 / Junior PM": "AI Engineer · Associate Researcher / Junior PM",
  "룩셈부르크 철도청 AI 도입 프로젝트의 요구사항 조율, 기술 타당성 연구 및 데이터 관련 업무. 인보이스 문서 인식 파이프라인 개선. 노화 예측 AI 모델 구축을 위한 전사체·후성유전체 데이터 수집.": "Requirements coordination, technical feasibility research, and data-related work for a railway AI project in Luxembourg. Invoice recognition pipeline optimization and transcriptomic and epigenomic data collection for aging prediction models.",
  "㈜예진": "Yejin Co., Ltd.",
  "Data Scientist · 선임연구원": "Data Scientist · Senior Researcher",
  "zeliai.com의 법률 AI Agent와 정책 기반 고객지원 챗봇 기획·개발 및 서비스 운영.": "Planned, developed, and operated the legal AI agent and policy-based customer support chatbot for zeliai.com.",
  "AI 모델부터 데이터, 평가, 서비스 운영까지. 문제에 맞게 기술을 선택하고 실제 시스템에 적용합니다.": "From AI models and data to evaluation and operations, I select technologies suited to each problem and integrate them into working systems.",
  "질의 의도를 파악하고 검색과 생성 경로를 구성하여 도메인 특화 AI 응답을 구현합니다.": "Analyze query intent and orchestrate retrieval and generation for domain-specific AI responses.",
  "질의 재구성 · 의도 기반 라우팅 · 근거 선별": "Query rewriting · Intent-based routing · Evidence selection",
  "문서의 문자와 레이아웃을 복원하고 기존 업무 시스템이 활용할 수 있는 구조화된 데이터로 변환합니다.": "Reconstruct text and document layouts and convert them into structured data compatible with existing business systems.",
  "좌표 기반 표 복원 · 문서 파싱 · 출력 호환성": "Coordinate-based table reconstruction · Document parsing · Output compatibility",
  "비정형 출처에서 정보를 추출하고 원문 근거, 중복 및 출처 간 불일치를 검증합니다.": "Extract information from unstructured sources and validate original evidence, duplicates, and cross-source conflicts.",
  "Evidence Gate · 중복 병합 · Confidence Scoring": "Evidence gate · Deduplication · Confidence scoring",
  "AI 기능을 API, 스트리밍 응답, 데이터 저장 및 사용자 인터페이스에 연결합니다.": "Integrate AI capabilities with APIs, streaming responses, data storage, and user interfaces.",
  "서비스 API · 실시간 응답 · 제품 통합": "Service APIs · Real-time responses · Product integration",
  "최종 업무 출력에 맞는 평가 기준을 설정하고 모델 후보의 정확성, 처리시간 및 자원 사용량을 비교합니다.": "Define evaluation criteria around business outputs and compare candidate models for accuracy, latency, and resource consumption.",
  "비교 실험 · 실패 분석 · 기술 선정": "Comparative experiments · Failure analysis · Technology selection",
  "응답 품질 검증, 폴백, 관리자 검수와 테스트를 통해 AI 시스템의 실패에 대응합니다.": "Address AI system failures through response verification, fallbacks, human review, and testing.",
  "품질 평가 · 접근 제어 · 운영 모니터링 · CI": "Quality evaluation · Access control · Operational monitoring · CI",
  "AI 시스템 설계, 기술 실험, 산업 인사이트와 연구 기록을 통해 엔지니어링의 판단 과정을 공유합니다.": "I share engineering decisions through AI system design, technical experiments, industry insights, and research notes.",
  "신뢰할 수 있는 AI 시스템의 설계와 평가, 기술 실험, 연구 및 지속적인 학습에 관한 엔지니어링 기록을 시작합니다.": "A journal on reliable AI system design and evaluation, technical experiments, research, and continuous learning.",
  "최근 발행 글 최대 6개 · 원문은 Medium에서 읽을 수 있습니다.": "Up to six recent articles · Read the original posts on Medium.",
  "AI & Tech News Intelligence Agent. 기술 뉴스의 수집과 요약을 넘어 중요한 변화를 판단하고 근거를 제시하는 시스템을 구상하고 있습니다.": "AI & Tech News Intelligence Agent. Exploring a system that goes beyond news collection and summarization to identify significant developments and explain why they matter.",
  "기술의 가능성과": "The potential of technology.",
  "시스템의 책임.": "The responsibility of systems.",
  "국민대학교 경영대학원": "Kookmin University, Graduate School of Business Administration",
  "AI빅데이터 석사 · 2023.03–2025.02": "Master's in AI & Big Data · Mar 2023–Feb 2025",
  "회계학 학사 · 2014.08–2022.01": "Bachelor's in Accounting · Aug 2014–Jan 2022",
  "AI 시스템 설계, 엔지니어링 실험, 기업의 실제 문제를 해결하는 기술에 관심이 있습니다. 채용과 협업, 기술적 교류에 열려 있습니다.": "I am interested in AI system design, engineering experiments, and technology that solves real business problems. Open to career opportunities, collaboration, and technical discussions.",
  "기술 인사이트, 실험, 연구 기록을 읽어보세요.": "Explore technical insights, experiments, and research notes.",
  "최신 발행 글과 진행 중인 기술 프로젝트.": "Recent articles and ongoing technical projects.",
  "채용 및 협업 문의를 이메일로 보내주세요.": "Email me about career opportunities and collaboration.",
  "© 2026 이지수 · AI Engineer": "© 2026 Jisu Lee · AI Engineer",
  "CASE STUDY / 01 · ENTERPRISE AI · 2026.04–현재 실무 프로젝트": "CASE STUDY / 01 · ENTERPRISE AI · Apr 2026–Present · Professional project",
  "인보이스 문서 인식 파이프라인 최적화": "Invoice Document Recognition Pipeline Optimization",
  "동일 로컬 환경 · 인보이스 테스트 샘플 평균": "Same local environment · Average across invoice test samples",
  "2026.04 – 현재": "Apr 2026 – Present",
  "담당 역할 및 기여": "My Role & Contribution",
  "OCR·문서 파싱 및 VLM 후보를 비교 평가하고 RapidOCR 교체안을 제안·적용했습니다. 좌표 기반 표 복원과 출력 비교를 통해 기존 업무 파서와 XML 생성기를 유지하면서 추출 계층을 개선했습니다.": "Evaluated OCR, document parsing, and VLM candidates, then proposed and implemented a RapidOCR replacement. Improved the extraction layer through coordinate-based table reconstruction and output comparison while retaining the existing parser and XML generator.",
  "문제 정의": "Problem Definition",
  "프랑스어 인보이스의 문자, 품목 구조, 수량, VAT 및 합계의 정확도를 유지하면서 중간 PDF 생성과 표 추출 과정의 지연을 줄여야 했습니다. GPU 없이 실행되는 환경과 기존 업무 로직의 호환성도 고려했습니다.": "The goal was to reduce intermediate PDF generation and table extraction latency while preserving French text, line-item structure, quantities, VAT, and totals. The solution also needed to work without a GPU and remain compatible with existing business logic.",
  "추출 계층 개선 및 업무 로직 재사용": "Extraction Layer Optimization & Business Logic Reuse",
  "기존 OCRmyPDF 기반 경로를 RapidOCR의 위치 정보 기반 추출로 대체했습니다. 텍스트와 표라는 공통 입력 구조를 유지하여 후속 업무 로직의 변경을 최소화했습니다.": "Replaced the OCRmyPDF extraction path with RapidOCR coordinate-based extraction, preserving the shared text and table inputs to minimize downstream changes.",
  "원본 입력": "Source document",
  "검색 가능한 PDF 생성 → pdfplumber / Tabula": "Searchable PDF generation → pdfplumber / Tabula",
  "이미지 OCR → 위치 정보 기반 텍스트·표 복원": "Image OCR → Coordinate-based text and table reconstruction",
  "텍스트 및 표 데이터": "Text and table data",
  "헤더·품목·합계 구조화": "Header, line items, and totals",
  "거래 당사자 정보": "Trading party information",
  "UBL 구조 및 업무 데이터 매핑": "UBL structure and business data mapping",
  "외부 전송 테스트는 별도 수행": "Separate external transmission test",
  "두 추출 경로는 비교 대상이며 동일 파서와 XML 생성기를 재사용합니다.": "Both extraction paths use the same parser and XML generator for comparison.",
  "핵심 구현 방식": "Core Implementation",
  "OCR Bounding Box의 Y/X 좌표를 이용해 텍스트 행과 표의 열을 복원하고 기존 파서에 연결했습니다.": "Reconstructed text rows and table columns from OCR bounding-box coordinates and connected them to the existing parser.",
  "기존 규칙 기반 파서에서 프랑스어 헤더·청구 기간·품목·합계 정보를 구조화하고, 상위 품목과 하위 상세를 구분해 중복 계상을 방지합니다.": "The existing rule-based parser structures French headers, billing periods, line items, and totals, separating parent and detail items to avoid double counting.",
  "프랑스어 숫자와 날짜를 정규화하고 금액은 Decimal로 처리합니다.": "Normalize French numbers and dates, and represent monetary values with Decimal.",
  "기존 XML 생성기는 구조화된 인보이스와 거래 당사자 정보를 UBL로 변환하며, VAT·할인·청구 금액·품목을 매핑합니다.": "The existing XML generator converts structured invoices and trading party information to UBL, mapping VAT, discounts, monetary totals, and line items.",
  "OCR 교체와 별개로 기존 파서 및 XML 생성 로직을 재사용하고, 최종 XML 출력의 호환성을 검증했습니다.": "Reused the existing parser and XML generation logic and verified final XML output compatibility after the OCR replacement.",
  "OCR·VLM 비교 평가": "OCR & VLM Evaluation",
  "최종 PEPPOL XML의 업무 데이터 보존을 평가 기준으로 설정했습니다. 같은 테스트 문서에서 OCRmyPDF XML을 참조 결과로 삼아 헤더, 합계, 품목 구조, 레이아웃, 설명 텍스트, 프랑스어 문자를 비교했습니다. 수치는 정확 일치, 텍스트는 유사도 기반으로 평가하고 의심스러운 기본값도 탐지했습니다.": "Evaluated preservation of business data in the final PEPPOL XML. Using OCRmyPDF XML as the reference on the same test document, compared headers, totals, line-item structure, layout, descriptions, and French characters. Numeric values were checked for exact matches, text for similarity, and suspicious default values were flagged.",
  "Phase 1 · 초기 OCR 비교": "Phase 1 · Initial OCR comparison",
  "Initial XML match · 동일 문서": "Initial XML match · Same document",
  "주요 평가 결과": "Key findings",
  "비교 기준 XML": "Reference XML",
  "품목 금액 불일치(1건), 수량 불일치(3건), 부가가치세(VAT) 불일치(2건)": "Line-item amount mismatches (1), quantity mismatches (3), VAT mismatches (2)",
  "품목 금액 불일치(5건), 품목 설명 텍스트 오류(6건)": "Line-item amount mismatches (5), item description errors (6)",
  "초기 비교에서는 품목별 금액·수량·VAT 오류 때문에 OCRmyPDF 유지를 권장했습니다.": "The initial comparison favored retaining OCRmyPDF because alternatives produced line-item amount, quantity, and VAT errors.",
  "Phase 2 · 후보별 파이프라인 재설계": "Phase 2 · Candidate-specific pipeline redesign",
  "기존 PDF 추출 구조에 맞추는 대신 RapidOCR·docTR은 위치 정보, Docling은 문서 및 표 구조, VLM은 이미지 기반 JSON 추출을 활용했습니다.": "Rather than forcing all candidates into the existing PDF extraction workflow, used coordinates for RapidOCR and docTR, document and table structures for Docling, and image-to-JSON extraction for VLMs.",
  "OCR·문서 파싱 후보는 기준 XML의 품목과 할인 구조를 보존했습니다. VLM은 품목 누락·행 이동·금액·수량·VAT 오류를 보여 자동 청구 처리에 적합하지 않았습니다.": "OCR and document parsing candidates preserved the reference XML's line-item and allowance structure. VLMs exhibited missing items, shifted rows, and amount, quantity, and VAT errors, making them unsuitable for automated billing in these tests.",
  "Phase 3 · 로컬 VLM 최적화 실험": "Phase 3 · Local VLM optimization",
  "렌더링 해상도, 이미지·출력 토큰 및 프롬프트를 조정하고 경량 모델을 추가 실험했습니다. 초기 비교와 별도의 로컬 실행 실험입니다.": "Adjusted rendering resolution, image and output token settings, and prompts, and tested additional lightweight models. These were separate local execution experiments.",
  "주요 결과": "Key results",
  "합계 개선, 품목·텍스트 오류 지속": "Improved totals; line-item and text errors persisted",
  "합계 0점, 숫자 인식 프롬프트 개선 효과 없음": "Totals score of 0; numeric recognition prompts did not improve results",
  "최고 점수 설정에서도 Text 18.89 및 행별 오류 지속": "Even the best configuration scored 18.89 on text and retained row-level errors",
  "JSON 생성 실패": "JSON generation failed",
  "30분 이상 실행": "Ran for over 30 minutes",
  "MiniCPM-V와 Qwen2.5-VL 3B는 별도 로컬 실행에서 자원·완료 안정성 문제가 있었습니다. 종합 점수 향상만으로 정확한 회계 데이터 추출을 보장할 수 없어 VLM은 주 추출 방식에서 제외했습니다.": "MiniCPM-V and Qwen2.5-VL 3B had resource and completion reliability issues in separate local runs. Since higher aggregate scores did not ensure accurate accounting data, VLMs were not selected as the primary extraction method.",
  "RapidOCR 선정 근거": "Why RapidOCR",
  "후속 동일 문서 비교에서 기준 XML과 100점 일치.": "Achieved a score of 100 against the reference XML in the follow-up comparison on the same document.",
  "검색 가능한 중간 PDF 생성과 별도 표 추출 단계를 줄여 직접 구조 복원.": "Directly reconstructs structure while reducing intermediate searchable PDF generation and separate table extraction.",
  "Docling·docTR과 동일한 비교 점수를 확보하면서 더 집중된 OCR 처리 스택 선택.": "Matched the comparison scores of Docling and docTR while choosing a more focused OCR stack.",
  "검색 가능한 PDF 보존이 필수인 환경에서는 OCRmyPDF의 장점이 유효.": "OCRmyPDF remains useful where retaining searchable PDFs is essential.",
  "XML 생성이라는 목표에 맞춰 출력 일치도, 실행 효율, 의존성 및 유지보수성을 함께 고려했습니다.": "Considered output fidelity, execution efficiency, dependencies, and maintainability in light of the XML generation objective.",
  "성과 및 검증": "Results & Validation",
  "동일 로컬 환경에서 인보이스 테스트 샘플들을 같은 파서와 XML 생성기로 처리했습니다. 두 경로 모두 전체 테스트 샘플 변환에 성공했고 인보이스 번호·TTC·표 행 수가 일치했습니다.": "Processed invoice test samples in the same local environment with the same parser and XML generator. Both paths completed all test conversions with matching invoice IDs, tax-inclusive totals, and table row counts.",
  "모든 테스트 샘플에서 처리시간이 단축되었으며, 평균·최대 Peak RAM도 감소했습니다. 일부 문서에서는 Peak RAM이 증가했습니다. 임시 디스크 사용량은 벤치마크에서 0 MB로 관측되었습니다.": "Processing time decreased for every test sample, and average and maximum peak RAM also fell, although some individual documents used more peak RAM. Temporary disk usage was observed at 0 MB in the benchmark.",
  "48.8% 단축": "48.8% reduction",
  "4.954초 → 2.536초 · 동일 로컬 환경 · 인보이스 테스트 샘플 평균": "4.954s → 2.536s · Same local environment · Invoice test sample average",
  "외부 XML 전송 테스트에서 정상 수락을 확인했습니다.": "The generated XML was accepted in an external transmission test.",
  "CASE STUDY / 02 · AGENTIC AI · 2025.05–2026.03 출시·운영 경험": "CASE STUDY / 02 · AGENTIC AI · May 2025–Mar 2026 · Launched & operated",
  "㈜예진 · ZeliAi": "Yejin Co., Ltd. · ZeliAi",
  "기획 및 개발": "Planning & development",
  "ZeliAi 법률 AI Agent의 기획·개발을 담당했습니다. 검색 및 질의 라우팅, 응답 품질 평가와 폴백, API 및 문서 생성 기능을 통합했습니다.": "Planned and developed ZeliAi's legal AI agent, integrating retrieval, query routing, response quality evaluation, fallbacks, APIs, and document generation.",
  "정확한 조문 번호·법률 용어와 자연어 질문을 함께 처리하고, 법령·판례 근거에 기반한 답변을 제공해야 했습니다. 질문 유형과 정확성 요구에 따라 검색 및 응답 전략을 구분했습니다.": "The service needed to handle precise legal terms and article numbers as well as natural-language questions, with answers grounded in statutes and case law. Retrieval and response strategies were adapted to question types and accuracy requirements.",
  "시스템 아키텍처": "System Architecture",
  "자연어 질문": "Natural-language query",
  "의도 분석 및 질의 재구성": "Intent analysis and query rewriting",
  "Cross-Encoder · 근거 선별": "Cross-Encoder · Evidence selection",
  "근거 기반 응답 및 품질 평가": "Grounded response and quality evaluation",
  "응답 스트리밍": "Response streaming",
  "문서 생성 경로": "Document generation path",
  "검색 기반 응답 경로의 개요입니다. 질의 유형에 따라 처리 경로를 선택합니다.": "Retrieval-based response flow. The processing path depends on the query type.",
  "Hybrid RAG 설계": "Hybrid RAG Design",
  "의미 기반 검색과 정확한 법률 용어·조문 검색을 결합했습니다.": "Combined semantic retrieval with exact legal terminology and statutory article retrieval.",
  "검색 후보의 질문 관련성을 재평가했습니다.": "Reassessed the relevance of retrieved candidates to the query.",
  "관련성이 낮은 검색 결과를 제외해 근거 기반 응답을 지원합니다.": "Filtered low-relevance results to support grounded responses.",
  "모호한 질문과 후속 질의의 검색 의도를 재구성했습니다.": "Reformulated ambiguous and follow-up questions to improve retrieval intent.",
  "Agent 워크플로우 및 응답 신뢰성": "Agent Workflows & Response Reliability",
  "일반 상담, 문서 초안, 절차 안내, 최신 사건 조회의 네 가지 경로를 구성했습니다.": "Implemented four paths: general legal assistance, document drafts, procedural guidance, and recent case lookup.",
  "응답 속도와 품질 요구를 구분하고 정밀 모드에서 판례 충돌 및 리스크 분석을 수행합니다.": "Separated latency and quality requirements; the quality mode analyzes conflicting case law and risks.",
  "응답 평가·재생성 및 검색 지연·근거 부족에 대한 폴백을 적용했습니다.": "Applied response evaluation and regeneration, with fallbacks for retrieval delays or insufficient evidence.",
  "서비스 통합 및 운영": "Service Integration & Operations",
  "FastAPI SSE와 Node.js 문서 생성 기능을 분리하고 검색 캐싱과 지연 로딩으로 서비스 처리 구조를 개선했습니다. 6개 법률 분야와 95개 문서 템플릿을 지원하는 서비스를 출시·운영했습니다.": "Separated FastAPI SSE and Node.js document generation, improving processing architecture with retrieval caching and lazy loading. Launched and operated a service supporting six legal domains and 95 document templates.",
  "실제 상용 서비스 화면": "Production Service Screenshots",
  "서비스 진입부터 검색 과정, 답변, 원문 및 지원기관 안내까지 확인할 수 있습니다. 이미지를 클릭하면 원본을 새 탭에서 확인할 수 있습니다.": "The screenshots show service entry, retrieval, answers, source references, and support resources. Click an image to open the original in a new tab.",
  "서비스 화면 촬영일: 2026.11.27 (재직 이후).": "Screenshots captured on Nov 27, 2026 (after my employment ended).",
  "01 / 서비스 진입": "01 / Service entry",
  "ZeliAi 플랫폼의 AI Agent 메뉴에서 젤리 법령 길잡이 진입": "Accessing the legal guidance agent from ZeliAi's AI Agent menu.",
  "02 / 질문 입력": "02 / Query input",
  "법률 정보 제공 범위 안내와 자연어 질문 입력": "Legal information scope and natural-language query input.",
  "03 / 검색 진행 상태": "03 / Retrieval progress",
  "주제 분류, 법령·판례 및 조문 선별, 답변 정리 진행 상태 표시": "Progress indicators for topic classification, statute and case-law selection, and answer preparation.",
  "04 / 답변 생성": "04 / Answer generation",
  "개별 사건의 단정적 판단을 제한하고 관련 법령 중심으로 안내": "Guidance centered on relevant laws without definitive judgments on individual cases.",
  "05 / 법령·판례 근거": "05 / Statute and case-law evidence",
  "관련 조문·판례와 절차 안내를 구조화해 제시": "Structured presentation of relevant statutory articles, case law, and procedural guidance.",
  "06 / 원문 및 지원기관 연결": "06 / Sources and support resources",
  "법령·판례 원문 확인 링크와 도움받을 기관 안내": "Links to original legal sources and relevant support organizations.",
  "ZeliAi 서비스 ↗": "Visit ZeliAi ↗",
  "CASE STUDY / 03 · APPLIED AI · 2025.05–2026.03 출시·운영 경험": "CASE STUDY / 03 · APPLIED AI · May 2025–Mar 2026 · Launched & operated",
  "ZeliAi 고객지원 챗봇의 기획·개발을 담당했습니다. 다단계 응답 라우팅, 문서 검색, 서비스 연동 및 운영 모니터링을 구현했습니다.": "Planned and developed ZeliAi's customer support chatbot, implementing multi-stage response routing, document retrieval, service integration, and operational monitoring.",
  "문제 정의 및 기술 선택": "Problem Definition & Technology Selection",
  "정형 질문부터 복잡한 정책 문의까지 모든 요청에 LLM을 호출하는 방식은 불필요한 처리 비용을 발생시킬 수 있습니다. 문의 복잡도에 따라 응답 경로를 선택하고 앞 단계에서 해결되면 후속 호출을 생략하도록 설계했습니다.": "Calling an LLM for every request, from routine questions to complex policy inquiries, can create unnecessary costs. Designed response routing based on inquiry complexity, skipping later calls when an earlier stage resolves the request.",
  "사용자 문의": "Customer inquiry",
  "다양한 문서 형식": "Multiple document formats",
  "정형 응답과 검색 기반 응답을 우선 활용하고 필요에 따라 생성형 응답 또는 상담원 연결을 제공합니다.": "Prioritize structured and retrieval-based responses, using generative answers or human escalation when needed.",
  "지식 처리 및 응답 파이프라인": "Knowledge & Response Pipeline",
  "규칙·시나리오·경량 RAG·LLM·상담 전환의 5단계 응답 체계.": "Five-stage routing through rules, scenarios, lightweight RAG, LLM generation, and human escalation.",
  "8종 문서 포맷 파싱·청크 분할과 Ko-SRoBERTa / FAISS 기반 한국어 검색.": "Parsing and chunking across eight document formats, with Korean-language retrieval using Ko-SRoBERTa and FAISS.",
  "주요 정책 문서를 캐시로 선로딩해 반복 접근을 지원.": "Preloaded key policy documents into a cache for repeated access.",
  "Ktor와 React를 연계해 추천 질문, 관련 링크 및 상담원 전환을 제공.": "Integrated Ktor and React to support suggested questions, related links, and human escalation.",
  "서비스 적용 및 운영": "Deployment & Operations",
  "상용 고객지원 서비스에 적용하고 Docker 컨테이너 운영 및 SLO 모니터링을 수행했습니다. 앞 단계에서 해결된 문의의 LLM 호출을 생략하고 자동 해결이 어려운 문의는 상담원 연결을 제공하도록 구성했습니다.": "Integrated into a commercial support service and handled Docker container operations and SLO monitoring. Skipped LLM calls for requests resolved earlier and offered human escalation for inquiries that could not be resolved automatically.",
  "Crumb — AI 데이터 구조화 및 검수 서비스": "Crumb — AI Data Structuring & Review System",
  "CASE STUDY / 04 · PERSONAL PROJECT · 2026.11–현재 출시 전 검증": "CASE STUDY / 04 · PERSONAL PROJECT · Nov 2026–Present · Pre-launch validation",
  "개인 프로젝트": "Personal project",
  "2026.11 – 현재": "Nov 2026 – Present",
  "개발 · 출시 전 기능 검증": "Development · Pre-launch functional validation",
  "디저트 팝업 정보 제공 iOS 앱과 관리자 웹을 개발하는 개인 프로젝트입니다. AI 데이터 수집·검증, 관리자 승인, DB 및 API 연동을 설계하고 구현했습니다.": "A personal project building an iOS app and admin web interface for dessert pop-up information. Designed and implemented AI data collection, validation, admin approval, and database and API integration.",
  "팝업 정보는 여러 출처에 흩어져 있으며 행사 기간·장소·브랜드가 서로 다르게 기록됩니다. LLM 추출 결과를 그대로 게시하면 다른 행사의 정보가 섞이거나 무관한 콘텐츠가 공개될 수 있어 검증과 승인 절차가 필요했습니다.": "Pop-up information is scattered across sources, with inconsistent dates, venues, and brands. Publishing LLM outputs directly could mix different events or expose irrelevant content, making validation and approval essential.",
  "수집·검증·승인 아키텍처": "Collection, Validation & Approval Architecture",
  "공개 출처 탐색 · 정기 및 수동 수집": "Public source discovery · Scheduled and manual collection",
  "Anthropic LLM · 규칙 기반 폴백": "Anthropic LLM · Rule-based fallback",
  "분류 · 정규화 · 원문 근거 검증": "Classification · Normalization · Source evidence validation",
  "중복 병합 · 출처 충돌 · 신뢰도 평가": "Deduplication · Source conflict detection · Confidence scoring",
  "관리자 검수 및 승인 대기": "Awaiting admin review and approval",
  "원문 대조 · 수정 · 승인 / 보류 / 반려": "Source verification · Editing · Approve / Hold / Reject",
  "승인·게시 데이터": "Approved and published data",
  "미승인 정보 비공개": "Unapproved information remains private",
  "게시된 정보 제공 · FastAPI / PostgreSQL": "Published information delivery · FastAPI / PostgreSQL",
  "수집 후보와 게시 데이터를 분리해 AI 추출 결과가 자동 공개되지 않도록 설계했습니다.": "Separated collected candidates from published data to prevent automatic publication of AI-extracted results.",
  "AI 추출과 검증의 분리": "Separating AI Extraction from Validation",
  "공개 출처의 비정형 정보를 LLM으로 추출하고 제한된 조건에서 규칙 기반 추출을 사용합니다.": "Extract unstructured information from public sources using an LLM, with rule-based extraction under limited conditions.",
  "브랜드, 행사 기간, 장소 및 디저트 팝업 여부를 원문과 대조해 근거가 부족한 후보를 제외합니다.": "Verify brand, dates, venue, and dessert pop-up eligibility against original sources, excluding candidates with insufficient evidence.",
  "브랜드 유사도, 장소 일치 여부, 행사 기간 중첩을 종합해 동일 행사를 병합합니다.": "Merge matching events based on brand similarity, venue match, and overlapping event dates.",
  "출처 신뢰도, 독립 출처 일치, 정보 완성도와 충돌을 점수화하여 관리자 검수에 활용합니다.": "Score source credibility, independent-source agreement, completeness, and conflicts to support admin review.",
  "점수는 데이터 검수용 규칙 기반 신뢰도 지표이며 모델 정확도나 게시 승인 자체를 의미하지 않습니다.": "The score is a rule-based data confidence indicator for review, not model accuracy or publication approval.",
  "Human-in-the-Loop 및 데이터 관리": "Human-in-the-Loop & Data Management",
  "관리자가 원문과 추출 결과를 대조하고 수정·승인한 정보를 게시합니다.": "Administrators compare extracted data with original sources, edit it, and approve it before publication.",
  "게시 행사 정보가 달라지면 변경 후보를 생성해 검수 후 반영합니다.": "When published event information changes, create update candidates for review before applying changes.",
  "후보·게시 데이터 분리, 역할 기반 권한 제어, 변경 이력 및 버전 검사를 적용했습니다.": "Implemented candidate and publication separation, role-based access control, revision history, and version checks.",
  "FastAPI·SQLAlchemy·PostgreSQL을 기반으로 관리자 기능과 공개 데이터 제공을 구성했습니다.": "Built administrative functionality and public data delivery using FastAPI, SQLAlchemy, and PostgreSQL.",
  "테스트 및 개발 상태": "Testing & Development Status",
  "수집·중복·근거 검증·관리자 검수·데이터베이스에 대한 pytest 테스트와 GitHub Actions CI를 구성했습니다. 코드 검사와 DB 마이그레이션 검증을 자동화했습니다.": "Configured pytest tests and GitHub Actions CI for collection, deduplication, evidence validation, admin review, and database behavior. Automated code checks and database migration validation.",
  "2026년 11월 시작한 개인 프로젝트로 현재 출시 전 기능 검증 단계입니다.": "A personal project started in November 2026, currently in pre-launch functional validation.",
  "프로젝트 목록": "All projects",
  "주 메뉴": "Main navigation",
  "전문 분야": "Areas of expertise",
  "AI 엔지니어 캐릭터 모션": "AI engineer character animation",
  "모션 일시정지": "Pause animation",
  "모션 재생": "Play animation",
  "관련 기술 및 방법": "Related technologies and methods",
  "목차": "Table of contents",
  "프로젝트 이동": "Project navigation",
  "젤리 법령 길잡이 실제 질문 및 답변 화면": "Legal guidance agent: real query and response screen",
  "서비스 진입 — ZeliAi 플랫폼의 AI Agent 메뉴에서 젤리 법령 길잡이 진입": "Service entry — Accessing the legal guidance agent through ZeliAi's AI Agent menu",
  "질문 입력 — 법률 정보 제공 범위 안내와 자연어 질문 입력": "Query input — Legal information scope and natural-language question",
  "검색 진행 상태 — 주제 분류, 법령·판례 및 조문 선별, 답변 정리 진행 상태 표시": "Retrieval progress — Topic classification, legal source selection, and answer preparation",
  "답변 생성 — 개별 사건의 단정적 판단을 제한하고 관련 법령 중심으로 안내": "Answer generation — Guidance grounded in relevant law without definitive judgments",
  "법령·판례 근거 — 관련 조문·판례와 절차 안내를 구조화해 제시": "Legal evidence — Structured statutes, case law, and procedural guidance",
  "원문 및 지원기관 연결 — 법령·판례 원문 확인 링크와 도움받을 기관 안내": "Sources and support — Original legal sources and support organizations",
  "이지수 AI Engineer — Applied AI, Agentic Systems, Enterprise AI": "Jisu Lee, AI Engineer — Applied AI, Agentic Systems, Enterprise AI",
  "여러 출처의 디저트 팝업 정보를 수집·구조화하고 원문 검증, 출처 병합, 신뢰도 평가와 관리자 승인을 거쳐 게시하는 AI 데이터 파이프라인입니다.": "An AI data pipeline that collects and structures dessert pop-up information, validates source evidence, merges sources, scores confidence, and publishes after admin approval.",
  "이지수 | AI Engineer": "Jisu Lee | AI Engineer",
  "인보이스 문서 인식 파이프라인 최적화 | AI Engineer Portfolio": "Invoice Document Recognition Pipeline Optimization | AI Engineer Portfolio",
  "법률 AI Agent | AI Engineer Portfolio": "Legal AI Agent | AI Engineer Portfolio",
  "정책 기반 AI 고객지원 챗봇 | AI Engineer Portfolio": "Policy-based AI Support Chatbot | AI Engineer Portfolio",
  "Crumb — AI 데이터 구조화 및 검수 서비스 | AI Engineer Portfolio": "Crumb — AI Data Structuring & Review System | AI Engineer Portfolio",
  "주요 프로젝트": "Selected Projects",
  "경력": "Professional Experience",
  "기술 역량": "Technical Skills",
  "기술 블로그 및 실험": "Lab & Writing",
  "소개": "About Me",
  "AI를 탐구하며 발견한 것들, 기술에 대한 생각과 실험의 기록.": "Discoveries from exploring AI, reflections on technology, and notes from experiments.",
  "AI Engineer로서 관심을 두는 것은 새로운 기술을 도입하는 것 자체보다 실제 문제에 적합한 시스템을 만드는 일입니다. 회계학과 AI빅데이터를 공부하며 쌓은 비즈니스와 데이터에 대한 이해를 바탕으로, 업무의 맥락을 파악하고 해결해야 할 문제와 성공 기준을 먼저 정의합니다.": "As an AI engineer, I am more interested in building systems that fit real problems than in adopting new technology for its own sake. Drawing on my background in accounting and AI and big data, I start by understanding the business context, defining the problem, and establishing success criteria.",
  "모든 문제에 LLM이 필요한 것은 아니라고 생각합니다. 규칙 기반 로직으로 해결할 수 있는 영역과 모델의 추론이 필요한 영역을 구분하고, 데이터 품질과 정확도뿐 아니라 응답 속도, 비용, 유지보수성까지 고려해 기술을 선택합니다.": "I do not believe every problem requires an LLM. I distinguish tasks that can be handled by rule-based logic from those that require model inference, and choose technologies by considering data quality, accuracy, latency, cost, and maintainability.",
  "설계에 대한 판단은 실험과 평가를 통해 검증해야 합니다. 실제 사용 환경에서 발생하는 오류의 원인을 분석하고, 평가 결과를 바탕으로 시스템을 개선하는 과정을 중요하게 생각합니다. 궁극적으로 팀이 신뢰하고 지속적으로 발전시킬 수 있는 AI 시스템을 만드는 엔지니어를 지향합니다.": "I believe design decisions should be validated through experiments and evaluation. I value understanding the causes of failures in real-world use and improving systems based on the results. Ultimately, I aim to build AI systems that teams can trust and continue to improve."
};
const key="portfolio-language";
const root=document.documentElement;
const switcher=document.querySelector(".lang-switch");
if(!switcher)return;
const normalize=s=>s.trim().replace(/\s+/g," ");
const lookup=s=>dictionary[normalize(s)];
const texts=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let node;
while((node=walker.nextNode())){
  if(!node.parentElement||node.parentElement.closest("script,style,.lang-switch"))continue;
  const en=lookup(node.nodeValue);
  if(en){const ko=node.nodeValue;texts.push({node,ko,en:ko.match(/^\s*/)[0]+en+ko.match(/\s*$/)[0]});}
}
const attrs=[];
for(const element of document.querySelectorAll("[alt],[aria-label],[title],meta[name=description]")){
  if(element.closest(".lang-switch")||element.id==="motion-toggle")continue;
  for(const attr of ["alt","aria-label","title","content"]){
    const ko=element.getAttribute(attr);if(ko===null)continue;
    const en=lookup(ko);if(en)attrs.push({element,attr,ko,en});
  }
}
const titleKo=document.title,titleEn=lookup(titleKo)||titleKo;
const navigationLinks=[...document.querySelectorAll("a[href]")].filter(a=>{
  const h=a.getAttribute("href");return !a.hasAttribute("download")&&!h.startsWith("#")&&!/^(https?:|mailto:|tel:|\/\/)/i.test(h)&&/\.html(?:[?#]|$)/i.test(h);
}).map(a=>({a,href:a.getAttribute("href")}));
function preferred(){
 const query=new URLSearchParams(location.search).get("lang");
 if(query==="ko"||query==="en")return query;
 try{return localStorage.getItem(key)==="en"?"en":"ko";}catch{return "ko";}
}
function apply(lang,writeUrl=false){
 const english=lang==="en";
 root.lang=lang;
 for(const t of texts)t.node.nodeValue=english?t.en:t.ko;
 for(const t of attrs)t.element.setAttribute(t.attr,english?t.en:t.ko);
 document.title=english?titleEn:titleKo;
 for(const button of switcher.querySelectorAll("button"))button.setAttribute("aria-pressed",String(button.dataset.lang===lang));
 switcher.setAttribute("aria-label",english?"Language":"언어 선택");
 const motion=document.getElementById("motion-toggle");
 if(motion){const paused=motion.classList.contains("is-paused");motion.setAttribute("aria-label",english?(paused?"Play animation":"Pause animation"):(paused?"모션 재생":"모션 일시정지"));}
 for(const {a,href} of navigationLinks){
   const u=new URL(href,location.href);
   // Keep relative paths intact for GitHub Pages and local previews.
   const [before,hash=""]=href.split("#"),[pathname,query=""]=before.split("?");
   const params=new URLSearchParams(query);params.set("lang",lang);
   a.setAttribute("href",pathname+"?"+params.toString()+(hash?"#"+hash:""));
 }
 try{localStorage.setItem(key,lang);}catch{}
 if(writeUrl){try{const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(history.state,"",u);}catch{}}
 switcher.hidden=false;
}
switcher.addEventListener("click",event=>{const b=event.target.closest("button[data-lang]");if(b)apply(b.dataset.lang,true);});
window.addEventListener("pageshow",()=>apply(preferred()));
apply(preferred());
})();