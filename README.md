# DevOps Engineer Assessment Task

## Objective

This task evaluates your ability to:    
1. **Containerize** a Node.js application using Docker.  
2. Integrate **security scanning** and **QA automation** in a **CI/CD pipeline** using GitHub Actions.

---

## Task Requirements

You are provided with a working Node.js application that includes:

### 1. Node.js Application (Already Provided)
A **login page** with the following UI elements:
- **Text Fields**: Username and Password.  
- **Drop-down Menu**: Role selection with options `Admin`, `User`, `Guest`.  
- **Checkboxes**: Feature selection (`Analytics`, `Reports`, `Notifications`).  
- **Radio Buttons**: Subscription plans (`Free`, `Premium`, `Enterprise`).  

The application includes:
- Express.js server with endpoints:
  - **POST** `/login`: Validates username and password.
  - **GET** `/roles`, `/features`, `/plans`: Returns relevant data.
- **Cypress tests** for QA automation.

---

### 2. Containerization with Docker ⚠️ **YOUR TASK**

- Create a **Dockerfile** to containerize the Node.js application.
- Ensure the application runs on port **3000**.
- The container should be production-ready and follow Docker best practices.

---

### 3. Security Scanning ⚠️ **YOUR TASK**

Implement **multiple layers of security scanning** to demonstrate DevSecOps practices:

- **Dependency Audit**: Use `npm audit` to check for vulnerable packages in dependencies
- **Static Code Analysis**: Use ESLint with security rules to detect security anti-patterns  
- **JavaScript Vulnerability Detection**: Use retire.js to scan for known vulnerable JavaScript libraries
- **Report Generation**: Generate security reports in JSON format for analysis

**Expected Output**:
- `npm-audit-report.json` - Dependency vulnerability report
- `eslint-security-report.json` - Static analysis security findings  
- `retire-report.json` - JavaScript library vulnerability report

---

### 4. CI/CD Pipeline with GitHub Actions ⚠️ **YOUR TASK**

Configure a **GitHub Actions pipeline** that performs the following steps automatically:  

1. **Build and run the Docker container**.
2. **Execute Cypress tests** against the running application.
3. **Run your configured security scans**.
4. **Upload artifacts** including:
   - **Cypress test results** (screenshots/videos if tests fail).  
   - **Security scan reports** (JSON format).

---

## Getting Started

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm start` to start the application locally
4. Run `npm test` to execute Cypress tests
5. Implement the containerization and CI/CD pipeline requirements

---

## Success Criteria

- [ ] Dockerfile successfully builds and runs the application
- [ ] Application is accessible on port 3000 inside the container
- [ ] CI/CD pipeline builds the Docker container automatically
- [ ] CI/CD pipeline runs Cypress tests successfully
- [ ] Multiple security scans are integrated and produce reports
- [ ] All artifacts (test results, security reports) are uploaded
- [ ] Pipeline fails appropriately if tests fail or security issues are found