pipeline {
  agent any
  stages {
    stage('Build') {
      steps {
        echo 'Building...'
        echo 'Performing npm build...'
        sh 'whoami'
        sh 'which npm'
        sh 'npm install'
        sh 'npm run build-beta'
      }
    }
    stage('Test') {
      steps {
        echo 'Skipping testing...'
        // sh 'npm test'
      }
    }
    stage('Deploy') {
      steps {
        echo 'Deploying...'
        sh 'zip -r dist.zip dist/'
        withAWS(region:'us-east-1',credentials:'aws-deploy') {
          s3Upload(file:'dist',bucket:'rocstar-ui-beta',metadatas:['Cache-Control:max-age=0'])
        }
        // echo 'Archiving...'
        // nexusArtifactUploader(
        //     nexusVersion: 'nexus3',
        //     protocol: 'http',
        //     nexusUrl: '35.231.241.156:8081',
        //     groupId: 'com.kyra',
        //     version: '1.0',
        //     repository: 'frontend-builds',
        //     credentialsId: 'nexus-admin',
        //     artifacts: [
        //         [artifactId: 'rocstar-ui',
        //         classifier: '',
        //         file: 'dist.zip',
        //         type: 'zip']
        //     ]
        // )
        echo 'Done!'
      }
    }
  }
}