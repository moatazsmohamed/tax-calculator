<!-- project-profile-20261227 -->
# Tax Calculator · Cloud Native / DevOps Lab

**A small web application with a complete learning pipeline.**

IBM Full-Stack JavaScript coursework demonstrating a static calculator UI, JavaScript calculation logic, browser-level tests, container packaging and pipeline configuration. The existing light blue interface is deliberately utilitarian.

| Web layer | Delivery lab |
| --- | --- |
| HTML, Bootstrap, jQuery, JavaScript | Jasmine, Docker/nginx, Tekton |

[Existing UI capture](docs/tax-calculator-screenshot.png) · [Calculation logic](taxCalculator.js) · [Tests](spec/) · [Pipeline templates](tekton/) · [Container definition](Dockerfile)

Educational exercise only; no claim of current tax-law accuracy or active IBM Cloud deployment.

---

# Tax Calculator - Cloud Native / DevOps final project

Tax Calculator web application for the IBM Full-Stack JavaScript Developer certificate
(course: *Get Started with Cloud Native, DevOps, Agile, and NoSQL*).

The project takes a static jQuery/Bootstrap tax calculator and modernizes its delivery:

- Unit tests with **Jasmine**
- **Docker** container (nginx serving the static site)
- Deployment to **IBM Cloud Code Engine** through **IBM Cloud Container Registry**
- **Tekton** CI/CD pipeline that clones, tests, builds, pushes and deploys the application

## Application

| File | Purpose |
| --- | --- |
| `index.html` | Calculator UI (Bootstrap 5 + jQuery) |
| `script.js` | Handles the user input and updates the results |
| `taxCalculator.js` | `calculateTax()` - progressive US federal tax brackets |
| `style.css` | Page styling |
| `spec/taxCalculator.spec.js` | Jasmine unit tests |

## Run locally

```bash
npm install
npm test          # run the Jasmine unit tests
```

Serve the page with any static server, for example:

```bash
python -m http.server 8080
# open http://localhost:8080
```

## Docker

```bash
docker build -t tax-calculator:1 .
docker run -d -p 8080:80 --name tax-calculator tax-calculator:1
# open http://localhost:8080
```

## Tekton pipeline

The pipeline definitions live in `tekton/`:

| File | Content |
| --- | --- |
| `01-task-git-clone.yaml` | Clones the repository |
| `02-task-npm-test.yaml` | Installs dependencies and runs the unit tests |
| `03-task-build-push.yaml` | Builds and pushes the image with Kaniko |
| `04-task-deploy-code-engine.yaml` | Deploys to IBM Cloud Code Engine |
| `05-pipeline.yaml` | Pipeline: clone -> test -> build -> deploy |
| `06-pipelinerun.yaml` | Example PipelineRun |

Apply them on a cluster that has Tekton installed:

```bash
kubectl apply -f tekton/01-task-git-clone.yaml
kubectl apply -f tekton/02-task-npm-test.yaml
kubectl apply -f tekton/03-task-build-push.yaml
kubectl apply -f tekton/04-task-deploy-code-engine.yaml
kubectl apply -f tekton/05-pipeline.yaml
kubectl create -f tekton/06-pipelinerun.yaml
```

Required Kubernetes secrets: `icr-dockerconfig` (IBM Cloud Container Registry credentials) and
`ibmcloud-api-key` (key `api-key` with an IBM Cloud API key).

## Agile planning

The epic and user stories for this project are in `docs/part-a-epic-and-stories.md`.

## License

Apache-2.0 (see `LICENSE`).

## Verification and limitations

Run the existing Jasmine suite and check values at tax-bracket boundaries, then preview the page locally. The calculator is a course exercise, not current tax advice; its sample brackets must be verified independently before calculating any real obligations. No cloud deployment is needed for local verification.
