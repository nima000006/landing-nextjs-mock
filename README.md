# Daneshjouyar's Landing WEBSITE

## Front-End developer setup

#### Please follow these basic steps to start coding:

1. Install nodejs and npm
2. Install git
3. Install your favorite code editor
4. create a .gitconfig file in the root of the project using this command:

```
git config --global -e
```

## Preferred node version

```
 20.8.1
```

Use these commands to set the git configurations:

```
git config --global user.name "John Doe"
git config --global user.email johndoe@example.com

```

### For Cloning the project

```
git clone https://gitlab.example.com/superuni/development/front-group/landing-nextjs.git
```

### Create .env files (if doesn't exist) in the root of the project

add main IP's to the .env file like this (example):

```
NEXT_PUBLIC_API_URL=http://gateway.example.com
AUTH_SECRET=PWMJViQOp3xsdf43adRuh9PJmFo
```

### Install Packages

Then use npm install to install packages.

```
npm install
```

## Install commitizen (for developers)

Install commitizen package:

```
npm install -g commitizen
```

## For starting the app in development mode (for developers)

```
npm run dev
```

## For building the project in different modes

```
production : npm run build
staging: npm run build:staging
uat: npm run build:uat
```

## For Starting the project in different modes

```
npm start
```

## default Starting Port

```
3000
```

## Build directory after building process:

```
.next directory
```

## For fixing fixable linting issues use: (for developers)

```
npm run lint:fix
```

## For running tests

```
npm run test
```

## In Case of file name too long error on windows in git run the command below

```
git config --system core.longpaths true
git config core.ignorecase false
```

## Commenting guide: (for developers)

```
//! Descriptor comments
// Todo[developer name]: Adding todo comments
// unnecessary code comments

```

## After finishing your task: (for developers)

```
git add .
git cz (for committing)

git checkout dev (optional: in order to get latest data from dev branch)
git pull (optional)
git checkout - (optional:for getting back to your previous branch)
git rebase dev (optional)

[check if no conflicts are present]

git push

[create your merge request base on what you just have pushed.]

[Add Your time spent to gitlab and on to your task.]
```

## Stage and Production envs (example)

```
NEXT_PUBLIC_API_URL=https://gateway.example.com
AUTH_SECRET=PWMAPiQOp3xmdf43adRuh9PJmFo=
```

## In Case Network Issue add these scripts for Proxy

```
script:
  - npm config set proxy http://10.1.34.130:10809
  - npm config set https-proxy http://10.1.34.130:10809
  - npm config set strict-ssl false
  - npm config set registry https://registry.npmjs.org/
  - npm install -f
```

