# GitHub Actions Workflows

## Deploy Storybook to GitHub Pages

이 워크플로우는 main 브랜치에 push할 때마다 자동으로 Storybook을 빌드하고 GitHub Pages에 배포합니다.

### 설정 방법

1. GitHub 저장소 Settings > Pages로 이동
2. Source를 "GitHub Actions"로 선택
3. main 브랜치에 코드를 push하면 자동으로 배포됩니다

### 배포 URL

배포가 완료되면 다음 URL에서 Storybook을 확인할 수 있습니다:
- `https://{username}.github.io/{repository-name}/`

### 수동 배포

Actions 탭에서 "Deploy Storybook to GitHub Pages" 워크플로우를 선택하고 "Run workflow" 버튼을 클릭하여 수동으로 배포할 수 있습니다.
