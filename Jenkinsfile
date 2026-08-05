pipeline {
    agent {
        label 'agent any'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        PATH = "/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:${env.PATH}"

        AWS_REGION = "us-east-1"

       
        AWS_ACCOUNT_ID = "265766933371"

        ECR_REPOSITORY = "hawaii-yoga-retreat"
        IMAGE_NAME = "hawaii-yoga-retreat"
        IMAGE_TAG = "${BUILD_NUMBER}"

        ECR_REGISTRY = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

        SONAR_PROJECT_KEY = "hawaii-yoga-retreat"
        SONAR_PROJECT_NAME = "hawaii-yoga-retreat"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                sh '''
                    echo "Checking required tools..."

                    docker --version
                    aws --version
                    trivy --version
                    sonar-scanner --version
                '''
            }
        }

        stage('Validate Website Files') {
            steps {
                sh '''
                    echo "Checking website files..."

                    test -f index.html
                    test -f style.css
                    test -f script.js

                    echo "Website files were found."
                '''
            }
        }

        stage('Parallel Quality Checks') {
            failFast true

            parallel {

                stage('SonarQube Scan') {
                    steps {
                        withSonarQubeEnv('SonarQube') {
                            sh '''
                                echo "Running SonarQube scan..."

                                sonar-scanner \
                                  -Dsonar.projectKey=${SONAR_PROJECT_KEY} \
                                  -Dsonar.projectName=${SONAR_PROJECT_NAME} \
                                  -Dsonar.sources=. \
                                  -Dsonar.sourceEncoding=UTF-8 \
                                  -Dsonar.exclusions=terraform/**,node_modules/**,.git/**
                            '''
                        }
                    }
                }

                stage('Trivy Filesystem Scan') {
                    steps {
                        sh '''
                            echo "Running Trivy filesystem scan..."

                            trivy fs \
                              --severity HIGH,CRITICAL \
                              --ignore-unfixed \
                              --exit-code 0 \
                              .
                        '''
                    }
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    echo "Building Docker image..."

                    docker build \
                      -t ${IMAGE_NAME}:${IMAGE_TAG} \
                      -t ${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG} \
                      -t ${ECR_REGISTRY}/${ECR_REPOSITORY}:latest \
                      .
                '''
            }
        }

        stage('Trivy Image Scan') {
            steps {
                sh '''
                    echo "Scanning Docker image..."

                    trivy image \
                      --severity HIGH,CRITICAL \
                      --ignore-unfixed \
                      --exit-code 0 \
                      ${IMAGE_NAME}:${IMAGE_TAG}
                '''
            }
        }

        stage('Login to Amazon ECR') {
            steps {
                sh '''
                    echo "Logging in to Amazon ECR..."

                    aws ecr get-login-password \
                      --region ${AWS_REGION} | \
                    docker login \
                      --username AWS \
                      --password-stdin ${ECR_REGISTRY}
                '''
            }
        }

        stage('Push Docker Images') {
            steps {
                sh '''
                    echo "Pushing Docker images to ECR..."

                    docker push \
                      ${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG}

                    docker push \
                      ${ECR_REGISTRY}/${ECR_REPOSITORY}:latest
                '''
            }
        }

        stage('Verify Image in ECR') {
            steps {
                sh '''
                    echo "Verifying Docker image in ECR..."

                    aws ecr describe-images \
                      --repository-name ${ECR_REPOSITORY} \
                      --image-ids imageTag=${IMAGE_TAG} \
                      --region ${AWS_REGION}
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Docker image is ready. ECS deployment will be added here.'
            }
        }
    }

    post {
        success {
            echo "Hawaii Yoga Retreat pipeline completed successfully."
        }

        failure {
            echo "Hawaii Yoga Retreat pipeline failed. Check the failed stage."
        }

        always {
            cleanWs()
        }
    }
}
