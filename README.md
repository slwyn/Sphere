# HireSphere

HireSphere is a modern, responsive job portal built with React, Tailwind CSS, and Supabase. It provides seamless job browsing, application submission, and a robust administrative interface for managing job listings and tracking applications.

## Features

- **Public Job Board**: Browse available job listings with real-time updates.
- **Application System**: Users can submit applications and upload their requirement files (resumes).
- **Admin Dashboard**: Comprehensive admin tools for managing job postings, reviewing applications, and tracking feedback.
- **Real-Time Data**: Live updates for jobs and applications using Supabase real-time subscriptions.
- **Responsive Design**: Mobile-friendly user interface built with Tailwind CSS.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS
- **Backend / Database**: Supabase (PostgreSQL, Realtime, Storage)
- **Deployment / Build Tool**: Create React App

## Prerequisites

- Node.js + npm
- A Supabase project ([Supabase Dashboard](https://supabase.com/dashboard))

## Run locally

```bash
npm install
npm start
```

## Supabase Configuration

### 1) Create `.env`

This app reads Supabase config from environment variables. Create a `.env` file at the project root:

```env
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Get these from **Supabase Dashboard → Project Settings → API**:
- **Project URL** → `REACT_APP_SUPABASE_URL`
- **anon public key** → `REACT_APP_SUPABASE_ANON_KEY`

> **Security Note:** Never expose the `REACT_APP_SUPABASE_SERVICE_ROLE_KEY` in the browser or commit it to your repository.

### 2) Database Setup

The application expects the following tables to exist:
- `jobs`: Stores job listings and details.
- `applications`: Stores applicant submissions.
- `users` & `tokens`: Used for custom authentication and password resets.
- `feedback`: Used to store feedback reports.

You can use the provided `supabase_migration.sql` to apply necessary migrations (like adding a `deleted_at` column for soft deletes and creating the `feedback` table).

### 3) Storage Bucket

Create a storage bucket named `resumes` in your Supabase project. This is used for storing user-uploaded requirement files. Set the bucket access to **public** if you want links to be accessible directly.

### 4) Realtime Subscriptions

Run the SQL contained in `supabase_realtime_setup.sql` in your Supabase SQL Editor to enable real-time updates for the `jobs` and `applications` tables.

## Project Structure

- `src/components/pages/`: Public facing pages (Home, Jobs, About, Contact).
- `src/components/admin/`: Admin dashboard components and protected routes.
- `src/components/auth/`: Custom authentication components.
- `src/services/`: Supabase client and data handling services.
