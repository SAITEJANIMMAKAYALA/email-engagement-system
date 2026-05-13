# Automated Email Engagement & Activity Distribution System

## Overview

This project simulates realistic automated email communication between multiple accounts.

The system dynamically distributes email interactions, generates positive replies, tracks engagement metrics, and maintains analytics using a scalable backend architecture.

---

## Features

- Account Management
- Automated Email Simulation
- Intelligent Sender/Receiver Distribution
- Positive Reply Simulation
- Reputation Tracking
- Activity Analytics
- Scheduler Automation
- Anti-Repetition Logic
- Logs & Interaction History

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- node-cron

---

## Project Structure

src/
├── config/
├── controllers/
├── models/
├── routes/
├── services/
└── utils/

---

## Setup Instructions

### Install Dependencies

npm install

### Start Server

npm run dev

---

## Environment Variables

Create `.env`

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/emailSystem

---

## API Endpoints

### Account APIs

POST /api/accounts  
GET /api/accounts  
PATCH /api/accounts/:id/status

### Activity APIs

POST /api/activity/start  
POST /api/activity/pause

### Logs APIs

GET /api/logs

### Analytics APIs

GET /api/analytics/stats

---

## Core Features

### Dynamic Activity Scaling

The system gradually increases email activity and reputation scores dynamically during each automation cycle.

### Intelligent Distribution Engine

The engine:
- Randomizes sender/receiver mappings
- Prevents repetitive interactions
- Balances communication activity

### Positive Reply Simulation

The system automatically generates realistic positive replies and stores interaction history.

### Reputation Tracking

Each interaction updates account reputation and engagement statistics.

---

## Scheduling Logic

The system uses node-cron to automate activity every minute.

---

## Author

NIMMAKAYALA SAI TEJA