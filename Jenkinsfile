pipeline {
    agent any
    stages {
        stage('Inspect Agent') {
            steps { sh 'hostname; node -v; cat /etc/os-release' }
        }
        stage('Install Dependencies') {
            steps { sh 'npm ci' }
        }
        stage('Build Application') {
            steps { sh 'npm run build' }
        }
        stage('Run Tests') {
            steps { sh 'npm test' }
        }
    }
    post {
        success { echo 'Pipeline completed successfully!' }
        failure { echo 'Pipeline failed!' }
    }
}
