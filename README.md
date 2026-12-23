# ShortForm Studio

[숏폼 제작 가이드](https://daechanlife81.github.io/shortform-studio/)에서 다섯 채널의 제작 방법과 대표 영상을 살펴보세요.

Node 24에서 `npm install --package-lock=false`, `npm run build`, `npm run preview` 순서로 로컬 배포본을 확인합니다. 개발 서버는 `npm run dev`로 띄웁니다.

편집할 글은 `chapters/`의 주제별 Markdown 파일에 있습니다. 새 글은 `# slug | 한글 제목`으로 시작하고 바로 다음 줄에 답변을 한 문단으로 씁니다. `npm run build`가 문서를 분리하고 링크, 검색 색인, 구조화 데이터와 개인정보 노출 패턴을 점검합니다.

공개 자료만 큐레이션합니다. 영상 추가 시 원 채널의 공개 상태, 인용 근거, 썸네일 권리를 확인하고 허용한 자료만 등록하세요. 원본 제작 저장소나 운영 데이터는 이 빌드에서 읽지 않습니다.
