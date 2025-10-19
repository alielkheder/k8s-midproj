🚀 Kubernetes Mid-Project: Dockerized Node.js App on K8s

> A full-stack demonstration of container orchestration done right — clean, efficient, and production-ready (almost).


🧠 Overview

This project is a **Node.js web app** deployed on **Kubernetes**, built and run locally using **Docker Desktop’s built-in cluster**.  
It demonstrates essential Kubernetes concepts every engineer should master:

- ✅ **Deployment** — scalable container management  
- ✅ **Service** — stable networking for pods  
- ✅ **ConfigMap & Secret** — environment-based configuration  
- ✅ **Ingress** — external access via custom hostname  
- ✅ **Namespace** — logical separation for clean resource management  


 🏗️ Architecture

        ┌────────────────────┐
        │   Ingress (NGINX)  │
        │ midproj.localtest.me
        └──────────┬─────────┘
                   │
            ┌──────▼───────┐
            │   Service    │  ← ClusterIP (port 80)
            └──────┬───────┘
                   │
            ┌──────▼───────┐
            │ Deployment   │  ← Runs Node.js container
            │ midproj-app  │
            └──────┬───────┘
                   │
            ┌──────▼───────┐
            │   Pod(s)     │
            └──────────────┘

🧾 File Structure
k8s-midproj/
├── app.js                # Node.js app entry point
├── package.json          # Dependencies
├── Dockerfile            # Container definition
├── k8s/
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── secret.yaml
│   ├── deployment.yaml
│   ├── service.yaml
│   └── ingress.yaml
├── .gitignore
└── README.md
