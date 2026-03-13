# Overview

This is a simple web app that implements Manifest Bridge using React. After user exit the Manifest Bridge, the app retrieve the transfer status and renders on the home page.

Full documentation [here](https://manifest.stoplight.io/docs/documentation/199d301709248-embedding-bridge-inside-your-web-application#react)

## Prerequisite

- React >=16.8
- Valid credentials (If you have not yet signed up for an account, sign up [here](https://api.dashboard.usemanifest.com/))

## Get started

```
npm install
```

Fill out the contents of the .env file with the client id and client secret in your Manifest Portal.

Complete the functions of fetching transfer intent id and saving transfer data in lib/bridge.ts

Install the dependencies

```
npm run install:all
```

Start the app

```
npm run dev
```

The frontend app will run on port 3001
The backend app will run on port 3000
