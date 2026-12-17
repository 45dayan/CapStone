Full-Stack Blog Web Application


Project Description

A full-stack blog web application where users can log in, create posts, and perform full CRUD operations backed by a MySQL database. Users can also filter posts by category and view all published content on the home page.

My Role

I did not write the application source code. My work focused on containerizing the app, deploying it on AWS, and setting up the CI/CD pipeline:
• Containerized the frontend, backend, and MySQL database locally with Docker and Docker Compose.
• Deployed the app inside a custom AWS VPC using private EC2 instances, a Bastion Host for SSH access, and Amazon RDS for MySQL.
• Configured Nginx as a reverse proxy and set up an Application Load Balancer (ALB) with an SSL certificate, HTTP-to-HTTPS redirection, and custom DNS routing.
• Set up a GitHub Actions workflow to build, tag, and push Docker images to Docker Hub.

Local Containerization

Before deploying to AWS, I containerized the three-tier stack locally using Docker and Docker Compose (docker-compose.yml):
• capstone-web: React frontend running on port 3000.
• capstone-api: Node.js backend API running on port 8800, sharing a persistent upload-data volume with the frontend.
• capstone-mysql: MySQL 8.0 container mapped to host port 3307 with a mysqladmin ping health check so the API starts only after the database is ready.

Step 1: Build and Start Containers

bash
docker compose up -d --build


Step 2: List Built Docker Images

Verify that the frontend, backend, and MySQL images were created locally:
bash
docker images
<img width="1131" height="301" alt="Screenshot 2026-12-17 184630" src="https://github.com/user-attachments/assets/84e403b3-3a6d-4ba0-a5d0-c8330283cabe" />


Step 3: Check Container Status

Inspect all running and stopped containers along with their port mappings and health status:
bash
docker ps -a

<img width="1268" height="537" alt="Screenshot 2026-12-17 184959" src="https://github.com/user-attachments/assets/8b9fde88-1106-4b81-ae79-104774cbd4db" />

Step 4: Troubleshoot Using Container Logs

Check container logs to verify database connectivity, API startup, and frontend compilation:
bash
docker logs capstone-api
docker logs capstone-web

<img width="1258" height="257" alt="Screenshot 2026-12-17 190843" src="https://github.com/user-attachments/assets/4429c0f4-0b0b-4ebc-9570-f5db6fef3d94" />

<img width="1253" height="596" alt="Screenshot 2026-12-17 190924" src="https://github.com/user-attachments/assets/c6ae5341-c51a-4381-857e-14e77fcca702" />



Step 5: Verify Database Connection & Tables

Connect directly to the running MySQL container to confirm that the database and application tables were initialized properly:
bash
docker exec -it capstone-mysql mysql -u root -p -e "SHOW DATABASES; USE accounts; SHOW TABLES;"

<img width="1207" height="415" alt="Screenshot 2026-12-17 191354" src="https://github.com/user-attachments/assets/d465ca07-5efe-4a3d-84b0-0fa0f997181e" />

