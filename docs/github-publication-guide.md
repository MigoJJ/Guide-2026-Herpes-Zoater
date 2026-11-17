# GitHub 공개 저장소 개설 가이드

이 문서는 `Herpes Zoster CDS`를 오픈소스 저장소로 공개하기 위한 운영 절차다. 실제 환자 정보, 운영 EMR 설정, 인증정보는 어떤 단계에서도 저장소에 올리지 않는다.

## 권장 공개 구조

```text
GitHub organization: <organization-name>
Repository: herpes-zoster-cds
Visibility: Public
Default branch: main
Demo: GitHub Pages (demo-only; EMR integration disabled)
Production: separate institution-controlled private deployment
```

개인 계정보다 프로젝트를 장기적으로 관리할 수 있는 조직 계정을 권장한다. 조직 소유자, 코드 유지관리자, 임상 검토자를 서로 다른 역할로 지정한다.

## 공개 전 점검표

- [ ] 실제 환자 정보, 차트, 식별 가능한 스크린샷, 운영 로그가 없다.
- [ ] `.env`와 자격증명, API 키, 토큰, 운영 EMR 주소가 Git 이력과 현재 파일에 없다.
- [ ] `VITE_EMR_ALLOWED_ORIGINS`는 빈 값 또는 예제 값이며 실제 운영 origin이 아니다.
- [ ] README의 라이선스, 제3자 에셋 저작권 고지, 임상 면책문을 검토했다.
- [ ] `npm ci`, `npm run lint`, `npm test`, `npm run build`가 통과한다.
- [ ] `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`의 연락처와 운영 주체를 확인했다.
- [ ] GitHub Actions 로그와 배포 환경변수에 민감정보가 노출되지 않도록 검토했다.

공개 저장소의 코드와 Git 이력은 누구나 볼 수 있고 fork할 수 있다. 공개 이후 private으로 바꾸더라도 기존 공개 fork가 자동으로 회수되지는 않는다. 따라서 공개 전 Git 이력 점검이 필수다.

## GitHub에서 하는 작업

1. GitHub에서 조직을 만들거나 사용할 조직을 정한다.
2. **New repository**를 선택한다.
3. Repository name에 `herpes-zoster-cds`를 입력하고 Visibility를 **Public**으로 설정한다.
4. 원격 저장소에서 README, `.gitignore`, LICENSE를 새로 만들지 않는다. 현재 저장소의 파일을 기준으로 올린다.
5. Settings → General에서 Issues와 Discussions를 활성화한다.
6. Settings → Security에서 Dependabot alerts, Dependabot security updates, secret scanning/push protection(사용 가능한 경우)을 활성화한다.
7. Settings → Branches 또는 Rulesets에서 `main` 보호 규칙을 만든다.
   - Pull request 필수
   - CI 통과 필수
   - 임상 콘텐츠 변경에는 지정 검토자 승인 필수
   - 관리자의 직접 push도 가능한 한 제한
8. Actions 권한은 최소 권한으로 유지한다. 이 저장소의 CI는 `contents: read`만 필요하다.

GitHub의 공개 저장소와 보안 기능 안내는 [GitHub repository visibility documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)를 참고한다.

## 로컬에서 원격 저장소 연결

`<organization-name>`과 `<repository-name>`을 실제 값으로 바꾼 뒤 실행한다.

```sh
git remote add origin https://github.com/<organization-name>/<repository-name>.git
git branch -M main
git push -u origin main
```

이미 `origin`이 있다면 먼저 확인한다.

```sh
git remote -v
```

원격 주소가 잘못되었을 때만 다음처럼 변경한다.

```sh
git remote set-url origin https://github.com/<organization-name>/<repository-name>.git
```

## 첫 공개 릴리스

1. `v0.1.0` 릴리스를 생성한다.
2. 릴리스 노트에 지원 언어, 임상 콘텐츠 검토일, 알려진 제한사항을 적는다.
3. GitHub Pages에는 데모 전용 배포임과 실제 환자정보 입력 금지를 명시한다.
4. 실제 EMR 연동은 공개 데모와 분리된 기관 관리 환경에서만 설정한다.

## 권장 초기 이슈

- `[i18n] Extract remaining Korean UI strings into locale keys`
- `[i18n] Complete clinician-reviewed English SOAP templates`
- `[safety] Clear edited note when the EMR patient session changes`
- `[docs] Publish clinical evidence review process and contact channel`
- `[deployment] Add GitHub Pages demo workflow with EMR bridge disabled`
