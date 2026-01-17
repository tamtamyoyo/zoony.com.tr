# Deployment Guide to Vercel

This guide outlines the steps to deploy your Zoony Website to Vercel using GitHub.

## Prerequisites

1.  **GitHub Account**: [Sign up here](https://github.com/join).
2.  **Vercel Account**: [Sign up here](https://vercel.com/signup).
3.  **Git Installed**: Ensure Git is installed on your local machine.

## Step 1: Push Code to GitHub

1.  **Initialize Git (if not already done)**:
    Open your terminal in the project directory (`zoony-website-elevate-main`) and run:
    ```bash
    git init
    ```

2.  **Create a .gitignore file**:
    Ensure you have a `.gitignore` file to exclude `node_modules` and other unnecessary files. It should typically include:
    ```
    node_modules
    dist
    .env
    .DS_Store
    ```

3.  **Commit your changes**:
    ```bash
    git add .
    git commit -m "Initial commit for deployment"
    ```

4.  **Create a Repository on GitHub**:
    - Go to GitHub and click the **+** icon in the top right -> **New repository**.
    - Name your repository (e.g., `zoony-website`).
    - Click **Create repository**.

5.  **Push to GitHub**:
    Follow the instructions shown on GitHub to push your existing repository. It will look something like this:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/zoony-website.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Deploy to Vercel

1.  **Import Project**:
    - Go to your [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **Add New** -> **Project**.
    - Select **Import** next to your GitHub repository (`zoony-website`).

2.  **Configure Project**:
    - **Framework Preset**: Vercel should automatically detect **Vite**. If not, select it manually.
    - **Root Directory**: Ensure this is set to the root of your project ( `./` ).
    - **Build Command**: `vite build` (default).
    - **Output Directory**: `dist` (default).
    - **Install Command**: `npm install` (default).

3.  **Environment Variables (Optional)**:
    - If your project uses environment variables (e.g., API keys), add them under the **Environment Variables** section.

4.  **Deploy**:
    - Click **Deploy**.
    - Vercel will build your project. Once finished, you will see a success screen with your live URL.

## Step 3: Domain Configuration (Optional)

1.  Go to your project settings in Vercel.
2.  Navigate to **Domains**.
3.  Add your custom domain (e.g., `zoony.com.tr`).
4.  Follow the DNS configuration instructions provided by Vercel to update your domain's DNS records (usually adding an A record or CNAME).

## Troubleshooting

-   **404 on Refresh**: If you encounter 404 errors when refreshing pages, ensure the `vercel.json` file is present in the root directory with the correct rewrite rules (already included in this codebase).
-   **Build Failures**: Check the "Building" logs in Vercel to see specific error messages. Common issues include missing dependencies or type errors.

---

**Note**: Before deploying, ensure you have replaced the `public/favicon.ico` and `public/og-image.png` with your actual brand assets if you haven't done so already.
