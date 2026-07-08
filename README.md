# Secure System Monitor

A full-stack Linux security monitoring dashboard built using React, Node.js, and Express.

The application collects live system information from an Ubuntu machine and displays it through a protected web dashboard.

## Features

- JWT-based authentication
- Password verification using bcrypt
- Protected backend API routes
- Live hostname information
- Operating system platform and architecture
- Human-readable system uptime
- Local IP address detection
- UFW firewall status monitoring
- Recent Linux system logs
- Automatic security recommendations
- Login and logout functionality

## Tech Stack

### Frontend

- React
- Axios
- JavaScript
- HTML
- CSS

### Backend

- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs

### System and Security

- Ubuntu Linux
- UFW
- journalctl
- Node.js OS module

## Project Architecture

```text
React Frontend
      |
      v
Axios HTTP Requests
      |
      v
Express Backend
      |
      v
JWT Authentication Middleware
      |
      v
Routes
      |
      v
Controllers
      |
      v
Services
      |
      v
Ubuntu System Information
