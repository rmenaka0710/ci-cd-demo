# GitHub Actions vs Jenkins — practical reel demo

Prerequisites: Node.js 22, Git, GitHub account, Docker Desktop (Linux containers), VS Code. Run commands in PowerShell from this extracted directory.

## 1. Local validation
```powershell
npm ci
npm run build
npm test
```
The build checks JavaScript syntax; this is CI, not production deployment.

## 2. GitHub Actions
Create an empty public repository named cicd-demo at https://github.com/new. Do not add a README. This demo contains no secrets.
```powershell
git init
git add .
git commit -m "Initial CI demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cicd-demo.git
git push -u origin main
```
Replace YOUR_USERNAME. Open repository > Actions > Node.js CI Pipeline > latest run > build-and-test. Expand Inspect Runner and Run Tests. The workflow runs automatically on pushes to main and can also be triggered manually.

## 3. Jenkins
Start Docker Desktop, then:
```powershell
docker compose up -d --build
docker compose ps
docker exec jenkins-demo node -v
docker exec jenkins-demo cat /var/jenkins_home/secrets/initialAdminPassword
```
Open http://localhost:8080. Paste password, install suggested plugins, create admin user, confirm URL, start using Jenkins. Never record the password. If password file is missing, wait for startup and check `docker compose logs jenkins`.

New Item > cicd-demo > Pipeline > OK. Under Pipeline choose Pipeline script from SCM; SCM Git; repository URL same as above; credentials None (public repo); branch */main; script path Jenkinsfile. Save > Build Now > latest build > Console Output. Install Pipeline: Stage View plugin if graphical stages are desired. This local demo runs on the built-in node; production should use separate agents.

## 4. Compare
Expand Inspect Runner in GitHub and Inspect Agent in Jenkins. Compare hostname, OS and Node version. Both execute npm ci, npm run build and npm test. GitHub Actions uses a hosted runner here; Jenkins uses your Docker environment. GitHub Actions also supports self-hosted runners. Jenkins is manually triggered in this demo.

## Troubleshooting
- Docker daemon unavailable: start Docker Desktop and wait until ready.
- Port 8080 occupied: change host port in compose.yaml to 8081 and open localhost:8081.
- Jenkins Git checkout fails: verify public repository URL and main branch.
- npm not found: ensure job runs on the demo container's built-in node, not an unrelated agent.
- No Jenkins executor: check built-in node configuration and enable an executor for this local demo only.
- GitHub workflow absent: ensure .github/workflows/ci.yml was committed to main and Actions is enabled.

Stop Jenkins with `docker compose down` (keeps configuration). Do not add -v unless you intend to delete Jenkins data.
