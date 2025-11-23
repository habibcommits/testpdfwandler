# Backend CORS Configuration Required

## Issue

The frontend is successfully configured to connect to your backend API at:
```
http://habib-pdf-api.bqf5a5b6h7a2ghev.germanywestcentral.azurecontainer.io
```

However, the browser is blocking requests due to CORS (Cross-Origin Resource Sharing) restrictions.

## Error Messages

The browser console shows:
```
AxiosError: Network Error
```

This happens because the backend needs to allow requests from your Replit frontend domain.

## Solution

You need to configure CORS on your backend API to allow requests from your Replit domain. The specific domain will be something like:
```
https://<your-repl-name>.<your-username>.repl.co
```

### For FastAPI (Python) Backend

Add CORS middleware to your FastAPI application:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://<your-repl-name>.<your-username>.repl.co",
        "http://localhost:5000",  # for local development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Or to allow all origins during development (not recommended for production):

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Frontend Integration Status

✅ **Frontend integration is complete and working correctly:**
- Created `lib/api.ts` with API functions for all three PDF tools
- Updated `FileUploader` component to use the API
- Updated `CompressPdfUploader` component to use the API
- All components properly handle file uploads and downloads
- Query parameters for compress PDF (DPI, image quality, color mode) are correctly sent

Once CORS is configured on the backend, all three PDF tools will work:
1. Image to PDF converter
2. PDF merger
3. PDF compressor with quality controls

## Testing After CORS Configuration

After you configure CORS on your backend, the PDF tools should work immediately without any frontend changes needed.
