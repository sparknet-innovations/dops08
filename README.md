# **Designer Costume – DevOps Internship Project**

## **Overview**

This project is a cloud-native web application deployed using **DevOps best practices on Microsoft Azure**.
The application consists of a **React frontend**, **Node.js backend**, and **MongoDB Atlas** database, fully containerized and deployed using **Azure Container Apps** and **Infrastructure as Code (Terraform)**.

The **primary objective of this repository** is to serve as a **reference Azure deployment containing intentional DevOps misconfigurations**.
Interns are required to **identify, fix, and re-implement the same application on AWS Free Tier** as part of the internship evaluation.

---

## **Key Features**

* Full-stack application (React + Node.js)
* Dockerized frontend and backend services
* Azure Container Apps–based deployment
* Terraform Infrastructure as Code
* CI/CD pipeline using GitHub Actions
* Security scanning with Trivy
* Structured scripts for deployment and automation
* Designed specifically for **DevOps learning & troubleshooting**

---

## **Architecture**

The current implementation follows a **container-based cloud architecture**:

* Frontend and backend are packaged as Docker images
* Images are deployed as **Azure Container Apps**
* Centralized Container App Environment
* External ingress enabled for public access
* Infrastructure provisioned using Terraform
* CI/CD pipeline automates build and deploy stages

> ⚠️ This architecture intentionally includes misconfigurations for learning purposes.

---

## **Technology Stack**

### **Application**

* React (Frontend)
* Node.js & Express (Backend)
* MongoDB Atlas (Database)

### **DevOps & Cloud**

* Docker & Docker Compose
* Terraform
* Azure Container Apps
* Azure Resource Groups
* GitHub Actions (CI/CD)
* Trivy (Security Scanning)

---

## **Deployment Steps (Azure – Reference Only)**

> ⚠️ These steps describe the **existing Azure deployment**.
> Interns must **NOT reuse Azure** and must deploy independently on AWS.

1. Clone the repository
2. Build Docker images for frontend and backend
3. Provision Azure resources using Terraform
4. Deploy containers using Azure Container Apps
5. Verify application access via generated FQDN URLs

---

## **Azure Services Used**

* Azure Resource Group
* Azure Container App Environment
* Azure Container Apps
* Azure Container Registry (optional)
* Azure Networking (Ingress)
* Azure Monitor (optional)

---

## **Deliverables (For Interns)**

Interns must submit:

* ✅ Project Report (Word/PDF)
* ✅ GitHub Repository (own account)
* ✅ AWS Deployment Link (Free Tier only)
* ✅ 5–10 minute Video Walkthrough

---

## **Evaluation Criteria**

| Area                               | Weightage |
| ---------------------------------- | --------- |
| Azure Misconfigurations Identified | 20%       |
| Fix Strategy & Documentation       | 20%       |
| AWS Deployment (Free Tier)         | 20%       |
| CI/CD Pipeline Implementation      | 15%       |
| Security & Best Practices          | 10%       |
| Report Quality                     | 10%       |
| Video Walkthrough                  | 5%        |

