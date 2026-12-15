# Reel recording guide (60–90 seconds)

| Scene | Screen | Voice-over |
|---|---|---|
| 1 | app.js and app.test.js | If GitHub Actions can automate CI/CD, why do companies still use Jenkins? Let me show you with the same Node.js application. |
| 2 | ci.yml, highlight runs-on | With GitHub Actions, I define a YAML workflow. When I push code, GitHub provisions a runner and executes my build and tests. |
| 3 | GitHub Actions successful run | I don't need to maintain a separate CI server for this hosted runner. |
| 4 | Docker Desktop or docker compose ps, then Jenkinsfile | Now I'm running Jenkins inside my own Docker environment, defining the same stages using a Jenkinsfile. |
| 5 | Jenkins successful console output | Jenkins retrieves the same code and executes the same commands. |
| 6 | Inspect Runner and Inspect Agent logs | Look at the difference: one uses a GitHub-hosted runner, the other uses infrastructure I configured. |
| 7 | Both successful runs | GitHub Actions also supports self-hosted runners. Jenkins remains relevant because of its customization, plugins and established enterprise workflows. |
| 8 | Final question on screen | If you were building a pipeline today, would you choose Jenkins or GitHub Actions? And why? Comment below. |

Record after setup. Do not show credentials. This demonstrates CI, not deployment. Cover: If GitHub Actions exists, why Jenkins?
