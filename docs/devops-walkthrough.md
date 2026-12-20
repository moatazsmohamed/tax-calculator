# DevOps walkthrough - Tax Calculator

Task-by-task guide for the final project. Every command is meant to be run in the
project folder (or in the IBM Skills Network lab environment when IBM Cloud is needed).

## Status at a glance

| # | Task | Status on this machine |
| --- | --- | --- |
| 1 | Run unit tests using Jasmine | DONE - 7 specs, 0 failures |
| 2 | Create the Dockerfile | DONE - `Dockerfile` in the repo |
| 3 | Create a Docker image | Needs Docker daemon (run in lab) |
| 4 | Deploy and test the app in a Docker container | Needs Docker daemon (run in lab) - app itself tested locally |
| 5 | Tag and push the image to IBM Cloud Container Registry | Needs IBM Cloud account |
| 6 | Deploy the Tax Calculator on IBM Cloud | Needs IBM Cloud account |
| 7 | Create Tekton pipeline tasks | DONE - YAML in `tekton/` |
| 8 | Extend the pipeline to fetch the required tasks | DONE - `tekton/05-pipeline.yaml` |
| 9 | Run the Tekton pipeline | Needs a Tekton cluster / IBM Cloud CD |
| 10 | Deploy the image using the pipeline | Needs a Tekton cluster / IBM Cloud CD |

## Task 1 - Run the unit tests using Jasmine

```bash
npm install
npm test
```

Output:

```
> test
> jasmine

Randomized with seed 47608
Started
.......

7 specs, 0 failures
Finished in 0.008 seconds
```

## Task 2 - Create the Dockerfile

`Dockerfile`:

```dockerfile
FROM nginx
COPY favicon.ico /usr/share/nginx/html/favicon.ico
COPY index.html /usr/share/nginx/html/index.html
COPY script.js /usr/share/nginx/html/script.js
COPY style.css /usr/share/nginx/html/style.css
COPY taxCalculator.js /usr/share/nginx/html/taxCalculator.js
```

## Task 3 - Create a Docker image

```bash
docker build -t tax-calculator:1 .
docker images
```

## Task 4 - Deploy and test the web app in a Docker container

```bash
docker run -d -p 8080:80 --name tax-calculator tax-calculator:1
docker ps
```

Open http://localhost:8080, enter a taxable income (for example 50000) and click **Calculate**.
Expected: tax due **6,307.16** and effective rate **12.61 %** (same values as the unit tests).

## Task 5 - Tag and push the image to IBM Cloud Container Registry

```bash
ibmcloud login --apikey <YOUR_API_KEY> -r us-south
ibmcloud cr region-set us-south
ibmcloud cr login
docker tag tax-calculator:1 us.icr.io/<YOUR_NAMESPACE>/tax-calculator:1
docker push us.icr.io/<YOUR_NAMESPACE>/tax-calculator:1
ibmcloud cr images
```

## Task 6 - Deploy the Tax Calculator on IBM Cloud (Code Engine)

```bash
ibmcloud ce project create --name tax-calculator-project
ibmcloud ce project select --name tax-calculator-project
ibmcloud ce application create --name tax-calculator \
  --image us.icr.io/<YOUR_NAMESPACE>/tax-calculator:1 --port 80
ibmcloud ce application get --name tax-calculator
```

Open the application URL shown by the last command and verify the calculator.

## Task 7 - Create Tekton pipeline tasks

The tasks are in `tekton/`:

- `01-task-git-clone.yaml` - clones the repository
- `02-task-npm-test.yaml` - installs dependencies and runs `npm test`
- `03-task-build-push.yaml` - builds and pushes the image (Kaniko)
- `04-task-deploy-code-engine.yaml` - deploys to Code Engine

```bash
kubectl apply -f tekton/01-task-git-clone.yaml
kubectl apply -f tekton/02-task-npm-test.yaml
kubectl apply -f tekton/03-task-build-push.yaml
kubectl apply -f tekton/04-task-deploy-code-engine.yaml
```

Create the required secrets first:

```bash
kubectl create secret docker-registry icr-dockerconfig \
  --docker-server=us.icr.io --docker-username=iamapikey --docker-password=<API_KEY>
kubectl create secret generic ibmcloud-api-key --from-literal=api-key=<API_KEY>
```

## Task 8 - Extend the pipeline to fetch the required tasks

`tekton/05-pipeline.yaml` chains the tasks: **clone -> unit-tests -> build-image -> deploy**.
The deploy step only runs when the unit tests pass.

```bash
kubectl apply -f tekton/05-pipeline.yaml
```

## Task 9 - Run the Tekton pipeline

```bash
kubectl create -f tekton/06-pipelinerun.yaml
tkn pipelinerun list
tkn pipelinerun logs -f
```

(On IBM Cloud Continuous Delivery, open the pipeline in the UI and press **Run pipeline**.)

## Task 10 - Deploy the image created by the pipeline

The `deploy-code-engine` task updates the Code Engine application with the image produced
by the pipeline. Verify the deployment:

```bash
ibmcloud ce application get --name tax-calculator
ibmcloud ce application list
```
