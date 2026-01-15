# React + Webpack 5 Starter
A minimal React 18 project bootstrapped from scratch using Webpack 5 and Babel, without Create React App or Vite.
This setup is intended for learning, customization, and production-ready control over the build process.

### 🚀 Features
* React 18
* Webpack 5
* Babel for JSX & modern JavaScript
* Hot Module Replacement (HMR)
* CSS support
* Tailwind CSS v4
* Source maps for debugging
* Clean production builds

### 🛠️ Prerequisites
* Node.js (v16 or later recommended)
* npm (v8+)

### 📦 Installation
Clone the repository and install dependencies:

`git clone <repository-url>`

`cd react-webpack`

`npm install`

### ▶️ Running the Development Server
`npm start`

* App runs at http://localhost:3000
* Hot reload enabled for faster development

### 🏗️ Production Build
`npm run build`

Output will be generated in the dist/ directory.

### ⚙️ Configuration Overview
#### Babel (.babelrc)
* @babel/preset-env – Transpiles modern JavaScript
* @babel/preset-react – Transpiles JSX

#### Webpack (webpack.config.js)
* Bundles JavaScript and assets
* Handles JSX via babel-loader
* Injects bundles using html-webpack-plugin
* Runs dev server with HMR

### 📜 Available Scripts
* *`npm start`*: Start development server
* *`npm run build`*: Create production build

### 📄 License
This project is licensed under the MIT License.
