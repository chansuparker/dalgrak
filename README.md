# 🍳 달그락 (Dalgrak)

**RAG(Retrieval-Augmented Generation) 기반 실시간 AI 요리 어시스턴트**

> 1인 가구 및 요리 초보자를 위한 실시간 상호작용형 AI 도우미 시스템입니다. 7,500개의 검증된 레시피 데이터를 바탕으로 환각 현상 없는 정확한 조리 정보를 제공합니다.

---

![설명](./images/ai채팅.png)
![설명](./images/ai채팅2.png)

## ✨ 핵심 기능 (Key Features)

- [cite_start]**RAG 기반 고정밀 응답**: LangChain과 Vector DB를 활용하여 응답 정확도를 97%까지 향상 (ChatGPT 4.0 대비 29%p 개선) [cite: 21, 70, 648]
- [cite_start]**초고속 응답 성능**: TTL 기반 캐싱 전략을 통해 반복 질의 시 평균 0.08초 내 응답 가능 [cite: 26, 650]
- [cite_start]**핸즈프리 음성 가이드**: Web Speech API를 활용하여 요리 중 손을 쓰지 않고도 음성으로 조리 단계 조작 가능 [cite: 73, 74, 656]
- [cite_start]**스마트 타이머**: 레시피 단계별 권장 조리 시간을 자동으로 설정하고 상태를 관리 [cite: 332, 346]
- [cite_start]**반응형 UI/UX**: Tailwind CSS와 React를 활용하여 최적화된 화면 제공 [cite: 515, 656]

---

![설명](./images/요리가이드.png)
![설명](./images/요리완료.png)

## 🏗️ 시스템 아키텍처 (System Architecture)

[cite_start]본 프로젝트는 독립적인 3-Tier 계층 구조로 설계되었습니다. [cite: 25, 115]

1. [cite_start]**Frontend**: React 18, Recoil (상태 관리), Vite, Tailwind CSS [cite: 231, 233, 349]
2. [cite_start]**Backend**: Spring Boot 3.0, Spring Data JPA, MySQL 8.0 [cite: 225, 226, 229]
3. [cite_start]**AI Layer**: Python 3.10, LangChain, OpenAI GPT-3.5-turbo, Chroma Vector DB [cite: 219, 220, 223]

---

## 📊 실험 결과 및 성능 (Evaluation)

- [cite_start]**데이터셋**: 만개의레시피 기반 정제된 7,359개 데이터 활용 [cite: 580, 582]
- [cite_start]**캐시 적중률**: 약 82.3%의 높은 적중률로 시스템 부하 최소화 [cite: 258, 613]
- [cite_start]**품질 지표**: Precision@5 기준 0.87의 높은 검색 품질 달성 [cite: 601, 602]

---

## 🛠️ 시작하기 (Getting Started)

### 환경 변수 설정 (.env)

본 프로젝트를 실행하려면 다음과 같은 환경 변수가 필요합니다.

```env
OPENAI_API_KEY=your_api_key_here
DATABASE_URL=your_mysql_url
```

# Frontend

cd frontend && npm install && npm run dev

# Backend

./gradlew bootRun
