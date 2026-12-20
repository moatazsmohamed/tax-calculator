# Part A - Epic and User Stories (Tax Calculator)

> Ready to paste into a Kanban board (Trello, GitHub Projects, Jira...) or to submit as a document.
> The board uses three columns: **To Do**, **In Progress**, **Done**.

## Epic

**Title:** Update Tax Calculator

**Description:**
The Tax Calculator is currently a static web application that is deployed manually and has no
reliable delivery pipeline. This epic modernizes the application: containerize it with Docker,
deploy it to IBM Cloud (Code Engine) using IBM Cloud Container Registry, and automate the
build-test-deploy cycle with a Tekton pipeline that runs the Jasmine unit tests before every
deployment.

## User stories

### Story 1 - Convert the application to a container
*As a developer, I want to package the Tax Calculator in a Docker container so that it runs
consistently in any environment.*

**Acceptance criteria**
- [ ] A `Dockerfile` builds an nginx image that serves `index.html`, `style.css`, `script.js`,
      `taxCalculator.js` and `favicon.ico`.
- [ ] `docker build -t tax-calculator .` completes successfully.
- [ ] `docker run -p 8080:80 tax-calculator` serves the app at http://localhost:8080.
- [ ] The Jasmine unit tests (`npm test`) pass before the image is built.

**Description (lab):** To ensure every code unit performs as expected, run the unit tests first.
If the unit tests pass, publish the application in a Docker container.

### Story 2 - Deploy on IBM Cloud
*As a developer, I want to deploy the containerized Tax Calculator to IBM Cloud Code Engine so
that it is available to users online.*

**Acceptance criteria**
- [ ] The image is tagged and pushed to IBM Cloud Container Registry
      (`icr.io/<namespace>/tax-calculator:1`).
- [ ] A Code Engine application is created from that image.
- [ ] The application is publicly reachable and calculates taxes correctly.

**Description (lab):** Instead of hosting on a self-managed or internal virtual machine, deploy
the application on IBM Cloud using IBM Cloud Code Engine.

### Story 3 - Create a pipeline to build and deploy the application
*As a developer, I want a Tekton pipeline that builds, tests and deploys the application so
that releases are automated and reliable.*

**Acceptance criteria**
- [ ] The pipeline clones the repository and runs `npm install` + `npm test`.
- [ ] The pipeline builds the Docker image and pushes it to IBM Cloud Container Registry.
- [ ] The pipeline deploys the new image to Code Engine.
- [ ] The pipeline fails (and does not deploy) when a unit test fails.

**Description (lab):** The current build-and-deploy process involves far too many manual steps.
Use a Tekton pipeline to automate the build, test and package stages of the application.
