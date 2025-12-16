# OpenAI API Setup Guide

## Quick Setup

1. **Get your OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Sign in or create an account
   - Click "Create new secret key"
   - Copy the API key (starts with `sk-`)

2. **Configure the API Key:**
   
   **Option A: Environment Variable (Recommended)**
   ```bash
   # Create a .env file in your project root
   echo "VITE_OPENAI_API_KEY=your_actual_api_key_here" > .env
   ```
   
   **Option B: System Environment Variable**
   ```bash
   # Windows (PowerShell)
   $env:VITE_OPENAI_API_KEY="your_actual_api_key_here"
   
   # Windows (Command Prompt)
   set VITE_OPENAI_API_KEY=your_actual_api_key_here
   
   # Linux/Mac
   export VITE_OPENAI_API_KEY="your_actual_api_key_here"
   ```

3. **Restart your development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

## How It Works

- **With API Key:** Uses OpenAI GPT-4o-mini with vision to analyze plant images and provide detailed disease diagnosis
- **Without API Key:** Falls back to basic image analysis (still functional but less accurate)

## Features

✅ **Real AI Analysis:** Uses OpenAI's vision model to identify plant diseases
✅ **Detailed Diagnosis:** Provides disease name, severity, and confidence level
✅ **Treatment Recommendations:** Specific remedies and prevention tips
✅ **Fallback Support:** Works even without API key (basic analysis)
✅ **Error Handling:** Graceful fallbacks if API is unavailable

## Cost

- OpenAI GPT-4o-mini with vision: ~$0.003 per image analysis
- Very cost-effective for plant disease detection

## Troubleshooting

**"API key not configured" message:**
- Make sure your `.env` file is in the project root
- Restart your development server after adding the API key
- Check that the variable name is exactly `VITE_OPENAI_API_KEY`

**"Unable to access camera" error:**
- Ensure you're using HTTPS (required for camera access)
- Grant camera permission when prompted
- Try refreshing the page

**Analysis fails:**
- Check your internet connection
- Verify your OpenAI API key is valid
- The app will automatically fall back to basic analysis

