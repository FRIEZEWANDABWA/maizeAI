import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Validate we have a file
    const file = formData.get("file");
    if (!file) {
      return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
    }

    // Get the hidden environment variables
    // In Vercel, you will set API_URL to your Hugging Face Space URL
    // and MAIZEGUARD_API_KEY to your secret key.
    const API_URL = process.env.API_URL || "http://127.0.0.1:8000";
    const API_KEY = process.env.MAIZEGUARD_API_KEY || "dev_secret_key_123";

    // Forward the request to the real backend securely
    const response = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: {
        "X-API-Key": API_KEY,
        // We do NOT set Content-Type here because fetch will automatically
        // set the correct multipart/form-data boundary when passing FormData
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Backend Error:", errorText);
      return NextResponse.json({ 
        success: false, 
        message: `Backend API error: ${response.status}` 
      }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("Proxy Error:", error);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to connect to the MaizeGuard AI engine securely." 
    }, { status: 500 });
  }
}
