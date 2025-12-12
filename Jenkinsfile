pipeline {
    agent any
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                bat 'npm install'
            }
        }
        
        stage('Run Core Script') {
            steps {
                echo 'Running core.js...'
                bat 'node core.js'
            }
        }
        
        stage('Run Advanced Script') {
            steps {
                echo 'Running advanced.js...'
                bat 'node advanced.js'
            }
        }
        
        stage('Run Class Script') {
            steps {
                echo 'Running class.js...'
                bat 'node class.js'
            }
        }
    }
    
    post {
        always {
            echo 'Pipeline execution completed!'
        }
        success {
            echo 'All scripts executed successfully!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
