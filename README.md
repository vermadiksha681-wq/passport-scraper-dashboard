# Social Media Scraper Dashboard (Passport Analytics)

A production-grade, full-stack application developed for the Zebvo Newswire Private Limited recruitment task. This system aggregates, structures, filters, and translates passport-related content from multiple social platforms over the past 24 hours.

##  Tech Stack & Architecture

- **Frontend:** HTML5, CSS3 (Modular Layout), JavaScript (ES6, Fetch API)
- **Backend API:** Java 17, Spring Boot 3.x, Spring Data JPA, Hibernate
- **Database:** MySQL 8.x Workbench
- **Processing Engine (NLP/Scraper):** Python 3.x, MySQL Connector

The architecture is split into a data ingestion worker (Python Engine) that structures incoming social streams directly into the MySQL warehouse. The Java Spring Boot microservice handles corporate API layer operations, exposing structured JSON endpoints that fuel the decoupled responsive user dashboard.

---

## Core Features Implemented

1. **Gibberish & Spam Filtering:** Implemented a string-integrity checker within the Python engine to skip syntax bot-posts (e.g., matching random string clusters and crypto spam).
2. **Auto-Categorization:** Intelligently tags inputs under targeted domains (`Tatkal/Appointments`, `Scams/Fraud`, `General News & Guide`).
3. **AI Summary:** Automatically builds an agile ~30-word summary component for immediate human ingestion.
4. **Multilingual 1-Click Translation:** Handles instantaneous runtime localized translations (Hindi, Punjabi, Spanish, French) on the client dashboard.
5. **Data Export:** Advanced client-side CSV encoder allowing live downloads of structured intelligence feeds.

---

## Installation & Deployment Steps

### 1. Database Provisioning
Run the schema definitions in your MySQL instance:
```sql
CREATE DATABASE zebvo_dashboard;
USE zebvo_dashboard;