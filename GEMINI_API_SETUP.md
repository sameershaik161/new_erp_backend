# Google Gemini API Setup Guide

## Overview
The Student Achievement Portal now uses Google Gemini AI for intelligent certificate analysis and summarization. This provides more accurate and contextual analysis of student achievements.

## Setup Instructions

### 1. Get Your Gemini API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click on "Get API Key"
4. Create a new API key or use an existing one
5. Copy the API key

### 2. Configure the API Key
1. Open the `backend/.env` file
2. Find the line: `GEMINI_API_KEY=your-gemini-api-key-here`
3. Replace `your-gemini-api-key-here` with your actual API key
4. Save the file

### 3. Restart the Backend Server
```bash
cd backend
npm run dev
```

## Features Using Gemini AI

### Certificate Analysis
When an admin reviews a student's achievement certificate, the system now:
- **Intelligently summarizes** the certificate content
- **Calculates credibility scores** based on the issuing organization and achievement complexity
- **Recommends points** to award based on the achievement's value
- **Identifies key skills** demonstrated in the achievement
- **Flags potential concerns** if any discrepancies are detected

## How It Works

1. When analyzing a certificate, the system sends the certificate details to Gemini AI
2. Gemini processes the information and provides:
   - Summary of the achievement
   - Credibility score (0-100)
   - Recommended points
   - Key highlights
   - Skills identified
   - Any red flags

3. If Gemini API is not configured or fails, the system falls back to pattern-based analysis

## API Endpoint

The certificate analysis is available at:
```
POST /api/admin/analyze-certificate
```

Request body:
```json
{
  "title": "Certificate title",
  "description": "Certificate description",
  "category": "certification|competition|project|internship",
  "level": "international|national|state|college"
}
```

## Troubleshooting

### API Key Not Working
- Ensure the API key is correctly copied without any extra spaces
- Check if the API key has been activated in Google AI Studio
- Verify you have not exceeded the free tier limits

### Fallback to Pattern-Based Analysis
If you see "Pattern-based Analysis" in the results instead of "Google Gemini AI", it means:
- The API key is not configured
- The API key is invalid
- There was a network error connecting to Gemini

## Free Tier Limits
Google Gemini API offers a generous free tier:
- 60 requests per minute
- Suitable for most educational institution needs

## Security Notes
- Never commit the `.env` file with your API key to version control
- Keep your API key confidential
- Rotate your API key periodically for security

## Support
For issues with the Gemini integration, check:
- Backend console logs for error messages
- Network connectivity
- API key validity in Google AI Studio
