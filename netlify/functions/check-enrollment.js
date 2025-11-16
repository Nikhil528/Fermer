// netlify/functions/check-enrollment.js
const fetch = require('node-fetch');

exports.handler = async function(event, context) {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  // Handle preflight request
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { searchType, searchValue } = JSON.parse(event.body);
    
    console.log('Processing request:', { searchType, searchValue });

    const API_URL = 'https://mpfr.agristack.gov.in/farmer-registry-api-mp-web/agristack/v1/api/farmerRegistryWorkFlowConfiguration/checkApprovalStatus';
    
    const requestPayload = {
      searchType: searchType,
      searchValue: searchValue
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': 'Bearer null',
        'Origin': 'https://mpfr.agristack.gov.in',
        'Referer': 'https://mpfr.agristack.gov.in/farmer-registry-mp/'
      },
      body: JSON.stringify(requestPayload)
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(data)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        success: false, 
        message: 'Server error: ' + error.message 
      })
    };
  }
};
