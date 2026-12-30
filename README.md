# 딩마녀의 디자인 클래스 (dingwitch.com)

이 저장소의 `main` 브랜치에 올라간 내용이 네트리파이를 통해 dingwitch.com에 자동으로 배포됩니다.

- `public/` — 실제 사이트 파일 (index.html, 이미지, 글꼴)
- `tools/` — 사이트를 다시 만드는 스크립트
  - `python3 tools/build.py` — 원본 페이지와 수정 사항으로 `public/index.html`을 다시 만듭니다
  - `python3 tools/optimize.py` — 큰 이미지를 webp로 줄이고 참조를 고칩니다 (build 뒤에 꼭 실행)
  - `tools/make_fc.py` — 무료특강 신청 섹션(dingwitch-class 카드 화면)을 다시 만듭니다
- `netlify.toml` — 네트리파이 배포 설정 (빌드 없이 `public/` 폴더를 그대로 배포)
